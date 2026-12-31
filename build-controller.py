"""Build the companion installation archive; no HA import or tests."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_STORED
import ast
import json

root = Path(__file__).resolve().parent
folder = root / "custom_components" / "heatpump_controller"
version = json.loads((root / "package.json").read_text())["version"]
if json.loads((folder / "manifest.json").read_text())["version"] != version:
    raise SystemExit("Controller and card versions must match")
for path in folder.rglob("*.py"):
    ast.parse(path.read_text(encoding="utf-8"), filename=str(path))
for path in folder.rglob("*.json"):
    json.loads(path.read_text(encoding="utf-8"))
with ZipFile(root / "heatpump-controller.zip", "w", compression=ZIP_STORED) as archive:
    for path in sorted(folder.rglob("*"), key=lambda item: item.relative_to(root).as_posix()):
        if not path.is_file() or (path.suffix not in (".py", ".json") and path.name != "LICENSE"):
            continue
        info = ZipInfo(path.relative_to(root).as_posix(), date_time=(2026, 1, 1, 0, 0, 0))
        info.compress_type = ZIP_STORED
        info.external_attr = 0o644 << 16
        archive.writestr(info, path.read_text(encoding="utf-8").replace("\r\n", "\n").encode("utf-8"))
print("HeatPump Controller " + version + ": syntax checked and installation archive built")
