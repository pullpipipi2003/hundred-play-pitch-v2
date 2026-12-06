import { mkdirSync, writeFileSync } from 'node:fs';
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
const entry = "Name: Lampcast\nHook: Duel three-on-three across a felt tabletop where figurines can only strike foes inside their own cast shadow, and nudging the central brass lamp pivots every reach at once.\nCore loop: In the first thirty seconds you step your pewter hound right beside the glowing bulb so its long shadow pins a distant archer, then bump the lamp sideways next turn to swing two allied shadows across their exposed king.\nWhy replay: Across a five-table parlor cup, boards add shadow-splitting glass prisms, pocket mirrors, and twin swinging lamps alongside drafted figurines with distinct silhouettes like forked antlers or hollow rings, making every tiny lamp nudge rewire the entire match.";
writeFileSync(out + '/entry.txt', entry, 'utf8');
