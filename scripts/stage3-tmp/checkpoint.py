# Moves src/content/main/wNN/checkpoint.tmp.ts into `checkpoints` in course.ts: python3 -I scripts/stage3-tmp/checkpoint.py <week>
import sys, os
root = "/Users/harikiran.v01/GitHub/EnglishEasy/"
for n in map(int, sys.argv[1:]):
    f = f"{root}src/content/main/w{n:02d}/checkpoint.tmp.ts"
    t = open(f).read()
    body = t[t.index("export const checkpoint: Checkpoint = ") + len("export const checkpoint: Checkpoint = "):].rstrip()[:-1].strip()
    lines = body.split("\n")
    entry = "  " + "\n".join([lines[0]] + ["  " + l if l else l for l in lines[1:]]) + ",\n"
    p = root + "src/content/course.ts"
    s = open(p).read()
    anchor = "];\n\n/** Main-path weeks in course order. */"
    i = s.index(anchor)
    s = s[:i] + entry + s[i:]
    open(p, "w").write(s)
    os.remove(f)
    print("checkpoint", n)
