# Merges src/content/main/wNN/sound.tmp.ts into sounds.ts: python3 -I /tmp/ee-reg/sounds.py <week> …
import sys, re, os
root = "/Users/harikiran.v01/GitHub/EnglishEasy"
p = f"{root}/src/content/sounds.ts"
s = open(p).read()
for n in map(int, sys.argv[1:]):
    f = f"{root}/src/content/main/w{n:02d}/sound.tmp.ts"
    t = open(f).read()
    body = t[t.index("export const sound: SoundWeek = ") + len("export const sound: SoundWeek = "):].rstrip()
    assert body.endswith(";"), f
    body = body[:-1].strip()
    lines = body.split("\n")
    entry = f"  {n}: " + "\n".join([lines[0]] + ["  " + l if l else l for l in lines[1:]]) + ",\n"
    anchor = "};\n\nexport const soundOfWeek"
    assert f"\n  {n}: {{" not in s, n
    s = s.replace(anchor, entry + anchor)
    os.remove(f)
open(p, "w").write(s)
print("merged", sys.argv[1:])
