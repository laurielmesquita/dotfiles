#!/usr/bin/env python3
"""Install the local Codex theme into Antigravity IDE, with a restorable backup."""
import argparse
from pathlib import Path
import subprocess
import tempfile
import zipfile
import dotfiles

CLI = Path('/Applications/Antigravity IDE.app/Contents/Resources/app/bin/antigravity-ide')
ROOT = dotfiles.REPO / 'antigravity-ide'
SETTINGS = 'Library/Application Support/Antigravity IDE/User/settings.json'
REGISTRY = '.antigravity-ide/extensions/extensions.json'
EXTENSION = '.antigravity-ide/extensions/dotfiles.codex-theme-1.0.0'
FILES = [f'{EXTENSION}/package.json', f'{EXTENSION}/.vsixmanifest', f'{EXTENSION}/themes/codex-light.json', f'{EXTENSION}/themes/codex-dark.json']
XML = '''<?xml version="1.0" encoding="utf-8"?><PackageManifest Version="2.0.0" xmlns="http://schemas.microsoft.com/developer/vsx-schema/2011"><Metadata><Identity Id="codex-theme" Version="1.0.0" Publisher="dotfiles" Language="en-US"/><DisplayName>Codex Themes</DisplayName><Description xml:space="preserve">Codex light and dark themes</Description><Categories>Themes</Categories></Metadata><Installation><InstallationTarget Id="Microsoft.VisualStudio.Code"/></Installation><Dependencies/><Assets><Asset Type="Microsoft.VisualStudio.Code.Manifest" Path="extension/package.json" Addressable="true"/></Assets></PackageManifest>'''
TYPES = '''<?xml version="1.0" encoding="utf-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="json" ContentType="application/json"/><Default Extension="vsixmanifest" ContentType="text/xml"/></Types>'''

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--apply', action='store_true')
    parser.add_argument('--home', type=Path, default=Path.home())
    args = parser.parse_args()
    home = args.home.expanduser().resolve()
    if not CLI.is_file():
        raise SystemExit('Antigravity IDE CLI not found')
    paths = [SETTINGS, REGISTRY, *FILES]
    for rel in paths:
        dotfiles.safe_path(home, rel)
    target = home / SETTINGS
    current = dotfiles.jsonc(target.read_text()) if target.exists() else {}
    merged = dotfiles.merge(current, dotfiles.jsonc((ROOT / 'settings.json').read_text()))
    if not args.apply:
        print('Preview: install Codex Light/Dark and merge theme settings; existing extensions and preferences remain.')
        return
    snapshot = dotfiles.backup(home, paths)
    print(f'BACKUP {snapshot}', flush=True)
    try:
        with tempfile.TemporaryDirectory(prefix='codex-antigravity-') as temp:
            vsix = Path(temp) / 'codex.vsix'
            with zipfile.ZipFile(vsix, 'w', zipfile.ZIP_DEFLATED) as archive:
                archive.writestr('extension.vsixmanifest', XML)
                archive.writestr('[Content_Types].xml', TYPES)
                for relative in ('package.json', 'themes/codex-light.json', 'themes/codex-dark.json'):
                    archive.write(ROOT / relative, 'extension/' + relative)
            cmd = [str(CLI), '--extensions-dir', str(home / '.antigravity-ide/extensions'), '--user-data-dir', str(home / 'Library/Application Support/Antigravity IDE'), '--install-extension', str(vsix)]
            subprocess.run(cmd, check=True, timeout=60)
        dotfiles.atomic_write(target, dotfiles.encode(merged))
    except Exception:
        print('Installation failed; restoring the snapshot.', flush=True)
        dotfiles.restore(home, snapshot, apply=True)
        raise
    print('Installed Codex Light and Codex Dark and configured automatic appearance selection.')

if __name__ == '__main__':
    main()
