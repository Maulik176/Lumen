// Read-only: paste into Chrome's console inside a Lumen post's game frame (Inspect the game first).
// Prints the all-time board size, each night's lanterns and ranked solves, and every community island.
(async () => {
  const get = async (path) => { const r = await fetch(path); const t = await r.text(); try { return { status: r.status, json: JSON.parse(t) }; } catch { return { status: r.status, text: t.slice(0, 120) }; } };
  const all = await get('/api/leaderboard?scope=alltime');
  console.log('ALL-TIME', all.status, JSON.stringify(all.json ? { total: all.json.total, shown: all.json.top?.length } : all.text));
  const rows = [];
  for (let day = 1; day <= 14; day++) {
    const sky = await get(`/api/sky?day=${day}`);
    const board = await get(`/api/leaderboard?day=${day}`);
    rows.push(`#${day}: ${sky.json?.count ?? sky.status} lanterns, ${board.json?.total ?? board.status} ranked`);
  }
  console.log('NIGHTS\n' + rows.join('\n'));
  const islands = [];
  let after = 0;
  for (let page = 0; page < 10; page++) {
    const shelf = await get(`/api/community${after ? `?after=${after}` : ''}`);
    if (!shelf.json?.ok) { console.log('COMMUNITY', shelf.status, shelf.text ?? JSON.stringify(shelf.json)); break; }
    if (page === 0) islands.push(...shelf.json.week);
    islands.push(...shelf.json.older);
    if (shelf.json.next === null) break;
    after = shelf.json.next;
  }
  console.log('COMMUNITY\n' + islands.map((i) => `${i.number} ${i.name} by u/${i.maker}: ${i.plays} ranked${i.chosenFor ? `, Sunday #${i.chosenFor}` : ''}`).join('\n'));
})();
