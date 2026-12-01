Stage 3 writing kit (not committed). Owner decides the open points first; nothing runs until the owner asks.

1. python3 -I scripts/stage3-tmp/patch-check-week.py
2. Launch writers from prompts.json (one Opus general-purpose agent per week, background, batches of ~9 in course order: 41–49, 50–58, 59–67, 68–76, 77–80).
3. After a batch: python3 -I scripts/stage3-tmp/sounds.py <weeks>; move checkpoint.tmp.ts entries into `checkpoints` (54, 67, 80);
   node --import tsx scripts/stage3-tmp/register.mts <weeks>; check-week each week; fix word-once clashes in the later lesson;
   update course.test.ts and src/app/admin/admin.test.tsx (last released week).
4. At the end: git checkout scripts/check-week.mts; README count; BUILD_PLAN rows; owner runs npm run audio; lint, typecheck, npm test, npm run test:e2e.

Built 2026-11-11 (owner to review screenshots): BUILD_PLAN "After launch: ready for Stage 3" steps (a)–(c) are built (owner chose all four recommendations, 2026-11-11).
Then update WEEK_BRIEF.md: the review's story becomes the new `story` activity (not a one-speaker dialogue), one `passage` a week replaces that
week's Read it, and Week 78 / accent lines use the new accent voices.
