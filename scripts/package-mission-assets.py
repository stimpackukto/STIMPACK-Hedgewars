#!/usr/bin/env python3
"""Build mission-specific asset index and copy required files into existing web output."""
import json
import shutil
from pathlib import Path

root = Path(__file__).resolve().parents[1]
data = root / 'hedgewars/share/hedgewars/Data'
out = root / 'build/wasm-rebuild/bin/assets'
out.mkdir(parents=True, exist_ok=True)
missions = data / 'Missions'
groups = {k: sorted(p for p in (data/k).iterdir() if p.is_dir()) for k in ('Themes', 'Maps', 'Sounds/voices')}
hats = list((data/'Graphics/Hats').glob('*.png'))
manifest = {}
def rel(p):
    return p.relative_to(data).as_posix()
def files(p):
    return {q for q in p.rglob('*') if q.is_file()}
for script in sorted(missions.rglob('*.lua')):
    paths = {script}
    if script.relative_to(missions).parts[0] == 'Campaign':
        paths |= files(script.parent)
    source = '\n'.join(p.read_text(encoding='utf-8', errors='replace') for p in paths if p.suffix == '.lua')
    for kind, dirs in groups.items():
        for d in dirs:
            if d.name in source:
                paths |= files(d)
                if kind == 'Themes':
                    cfg = d/'theme.cfg'
                    if cfg.exists():
                        for music in (data/'Music').glob('*.ogg'):
                            if music.name in cfg.read_text(encoding='utf-8', errors='replace'):
                                paths.add(music)
    for hat in hats:
        if hat.stem in source:
            paths.add(hat)
    manifest[rel(script)] = sorted(rel(p) for p in paths)
all_files = {p for paths in manifest.values() for p in paths}
for path in sorted(all_files):
    dest = out/path
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(data/path, dest)
(out/'mission-assets.json').write_text(json.dumps(manifest, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print(f'{len(manifest)} mission scripts, {len(all_files)} assets prepared in {out}')
