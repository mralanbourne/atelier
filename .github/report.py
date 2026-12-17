"""Publish a version-specific badge and the corresponding public evidence."""
from pathlib import Path
import os
import re
import datetime

tag, sha, result, run = [os.environ[k] for k in ('TAG','SHA','RESULT','GITHUB_RUN_ID')]
if not (re.fullmatch(r'v\d+(?:\.\d+){2,3}',tag) and re.fullmatch('[a-f0-9]{64}',sha) and run.isdigit()):
    raise ValueError('Missing or invalid release metadata')
label, color = {
    'clear': ('No detections', '#bafa46'),
    'flagged': ('Flagged', '#ff967d'),
    '': ('Incomplete', '#ffcf77')
}[result]
repo = 'https://github.com/mralanbourne/atelier'
date = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d %H:%M UTC')
note = {
    'flagged': '> [!WARNING]\n> ClamAV flagged this download. Do not run it while the alert is under review.',
    'clear': 'ClamAV reported no detections for this file.',
    '': '> [!CAUTION]\n> The scan did not finish reliably. Wait for a complete result before running this file.'
}[result]
out = Path('scan')
out.mkdir(exist_ok=True)
(out/'badge.svg').write_text(f'''<svg xmlns="http://www.w3.org/2000/svg" width="352" height="38" viewBox="0 0 352 38" role="img" aria-label="ClamAV {tag} · {label}">
  <rect x=".5" y=".5" width="351" height="37" rx="10" fill="#101315" stroke="#363c42"/>
  <path d="M20 9l8 3v6q0 7-8 11-8-4-8-11v-6z" fill="none" stroke="{color}" stroke-width="1.6"/>
  <g font-family="Arial,sans-serif" font-size="14" font-weight="600">
    <text x="39" y="24" fill="#f3f5f7">ClamAV</text>
    <text x="105" y="24" fill="#bdc1ca" font-size="13">{tag}</text>
    <text x="338" y="24" text-anchor="end" fill="{color}">{label}</text>
  </g>
</svg>''')
(out/'README.md').write_text(f"""# Atelier.exe malware scan

**ClamAV · {label}** · [{tag}]({repo}/releases/tag/{tag}) · {date}

{note}

[Inspect the scan log and signature version]({repo}/actions/runs/{run}) · [All scan runs]({repo}/actions/workflows/scan.yml)

The workflow downloaded the full `Atelier.exe` from GitHub Releases and verified its SHA-256 before scanning.

```
{sha}
```

This result applies only to the file with that hash. It excludes the small installer and later downloads.
A single scanner can miss threats or flag legitimate software. Review any warnings before running the file.
""")
