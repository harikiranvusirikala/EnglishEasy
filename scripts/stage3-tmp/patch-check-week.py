# Lets check-week read a week's wNN/sound.tmp.ts while weeks are written in parallel. Revert with: git checkout scripts/check-week.mts
p = "/Users/harikiran.v01/GitHub/EnglishEasy/scripts/check-week.mts"
s = open(p).read()
s = s.replace('import { soundOfWeek } from "../src/content/sounds";', 'import { soundOfWeek, type SoundWeek } from "../src/content/sounds";')
s = s.replace("const written = await buildAll();", '''// TEMP (parallel writing): a week keeps its Sound of the week in wNN/sound.tmp.ts until merged into sounds.ts.
const soundFile = join(folder, "sound.tmp.ts");
const sound = soundOfWeek(week) ?? (existsSync(soundFile) ? ((await import(pathToFileURL(soundFile).href)) as { sound: SoundWeek }).sound : undefined);

const written = await buildAll();''')
s = s.replace("conversation, soundOfWeek(week));", "conversation, sound);")
open(p, "w").write(s)
print("patched")
