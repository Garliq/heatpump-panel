# SPDX-License-Identifier: GPL-3.0-only
"""Stable integration identity and versioned frontend URL."""
DOMAIN = "heatpump_controller"
VERSION = "0.5.0"
STATIC_URL = "/heatpump_panel"
SCRIPT_URL = f"{STATIC_URL}/heatpump-panel.js?v={VERSION}"
