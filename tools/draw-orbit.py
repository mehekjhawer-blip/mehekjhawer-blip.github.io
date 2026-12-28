"""Regenerate assets/orbit.svg with the Python standard library."""
from math import cos, sin, pi, radians
from pathlib import Path


def project(x, y, z):
    yaw, pitch, roll = map(radians, (-19, 57, -19))
    x, y = x * cos(yaw) - y * sin(yaw), x * sin(yaw) + y * cos(yaw)
    y, z = y * cos(pitch) - z * sin(pitch), y * sin(pitch) + z * cos(pitch)
    x, y = x * cos(roll) - y * sin(roll), x * sin(roll) + y * cos(roll)
    return 270 + x * 1.35, 178 + y * 1.35


def point(u, v):
    radius = 103 + 32 * cos(v)
    return project(radius * cos(u), radius * sin(u), 32 * sin(v))


def path(points, color, width, opacity, close=False):
    coords = [f"{x:.2f},{y:.2f}" for x, y in points]
    d = "M" + " L".join(coords) + (" Z" if close else "")
    return f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{width}" opacity="{opacity}"/>'


parts = ['''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 360">
<defs>
  <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
    <path d="M24 0H0V24" fill="none" stroke="#9db5a1" stroke-width=".65" opacity=".20"/>
  </pattern>
</defs>
<path fill="url(#grid)" d="M0 0h540v360H0z"/>
<g fill="none" stroke="#a9bfa8" stroke-width=".8" opacity=".52">
  <path d="M34 178h472M270 35v287" stroke-dasharray="3 5"/>
  <ellipse cx="270" cy="178" rx="222" ry="103" transform="rotate(-19 270 178)" stroke-dasharray="5 5"/>
  <path d="M42 172v12m-6-6h12m450-6v12m-6-6h12M264 40h12m-6-6v12M264 314h12m-6-6v12"/>
</g>''']
for i in range(40):
    u = 2 * pi * i / 40
    parts.append(path([point(u, 2 * pi * j / 80) for j in range(80)], "#b4c9ad", ".8", ".62", True))
for i in range(16):
    v = 2 * pi * i / 16
    parts.append(path([point(2 * pi * j / 144, v) for j in range(144)], "#c0d0b6", ".85", ".73", True))
parts.append(path([point(2 * pi * j / 144, pi / 8) for j in range(144)], "#e4a66e", "1.55", ".95", True))
parts.append('''<g fill="#e4a66e" stroke="#173b30" stroke-width="1.5">
<circle cx="65" cy="246" r="4"/><circle cx="475" cy="110" r="4"/>
</g>
<g fill="none" stroke="#e4a66e" stroke-width=".8" opacity=".85">
<path d="M65 246l-18 23H25M475 110l18-21h23"/>
</g>
<g fill="#e4a66e" font-family="monospace" font-size="9" letter-spacing="1">
<text x="25" y="281">A</text><text x="508" y="83">B</text>
</g>
</svg>''')
target = Path(__file__).resolve().parent.parent / "assets" / "orbit.svg"
target.write_text("\n".join(parts), encoding="utf-8")
print(target)
