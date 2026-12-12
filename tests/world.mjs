// Run with node tests/world.mjs after installing the game's build dependencies.
import assert from 'node:assert/strict';
import { build } from 'esbuild';
const result = await build({ entryPoints: ['src/game/worldEngine.ts'], bundle: true, write: false, format: 'esm' });
const { regions, simulate, calendar } = await import('data:text/javascript;base64,' + Buffer.from(result.outputFiles[0].contents).toString('base64'));
assert.deepEqual(calendar(0).milestones, [16,22,46,70]);
for (const id of Object.keys(regions)) {
  const spending = simulate(id,Array(70).fill(0));
  const cuts = simulate(id,Array(70).fill(1));
  assert.ok(spending.defaults.length >= 2 && cuts.breakdowns.length >= 4);
  assert.notEqual(simulate(id,[0,0]).briefs[2].body, simulate(id,[0,1]).briefs[2].body);
  for (let legacy=0; legacy<=24; legacy++) {
    const {rounds} = calendar(legacy);
    assert.equal(rounds.at(-1).day,730);
    assert.ok(rounds.every((r,i)=>!i || r.day > rounds[i-1].day));
    const votes = rounds.map((_,i)=>i%2);
    const run = simulate(id,votes,legacy);
    assert.deepEqual(run.snapshots.slice(0,legacy+1),simulate(id,votes.slice(0,legacy),legacy).snapshots);
    assert.equal(run.loan,0);
    for (const stats of run.snapshots) assert.ok(Object.values(stats).every(v=>v>=0 && v<=100));
  }
  let seed = 241;
  let wins = 0;
  for (let n=0;n<150;n++) {
    const votes = Array.from({length:70},()=> (seed=seed*16807%2147483647)%2);
    const run = simulate(id,votes);
    const { services, trust, reserves } = run.snapshots.at(-1);
    if (services>=62 && trust>=62 && reserves>=32 && run.defaults.length<2 && run.breakdowns.length<4) wins++;
  }
  assert.ok(wins>0 && wins<150);
  console.log(id, wins, 'funded recoveries in 150 seeded runs');
}
