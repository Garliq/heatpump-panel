"""Build the complete integration archive; parse source, never run HA or tests."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_STORED
import ast
import json

root = Path(__file__).resolve().parent
folder = root / "custom_components" / "heatpump_controller"
version = json.loads((root / "package.json").read_text())["version"]
if json.loads((folder / "manifest.json").read_text())["version"] != version:
    raise SystemExit("Integration and card versions must match")
constants = ast.parse((folder / "const.py").read_text())
versions = [node.value.value for node in constants.body if isinstance(node, ast.Assign)
            and any(isinstance(target, ast.Name) and target.id == "VERSION" for target in node.targets)]
if versions != [version]:
    raise SystemExit("Frontend URL and release versions must match")
frontend = folder / "www" / "heatpump-panel.js"
if frontend.read_bytes() != (root / "heatpump-panel.js").read_bytes():
    raise SystemExit("Integrated frontend must match the generated card bundle")
for path in folder.rglob("*.py"):
    ast.parse(path.read_text(encoding="utf-8"), filename=str(path))
for path in folder.rglob("*.json"):
    json.loads(path.read_text(encoding="utf-8"))
with ZipFile(root / "heatpump-panel.zip", "w", compression=ZIP_STORED) as archive:
    for path in sorted(folder.rglob("*"), key=lambda item: item.relative_to(root).as_posix()):
        if not path.is_file() or (path.suffix not in (".py", ".json", ".js", ".png") and path.name != "LICENSE"):
            continue
        info = ZipInfo(path.relative_to(root).as_posix(), date_time=(2026, 1, 1, 0, 0, 0))
        info.create_system = 3
        info.compress_type = ZIP_STORED
        info.external_attr = 0o644 << 16
        data = path.read_bytes() if path.suffix == ".png" else path.read_text(encoding="utf-8").replace("\r\n", "\n").encode("utf-8")
        archive.writestr(info, data)
print("HeatPump Panel " + version + ": syntax checked and complete integration archive built")
