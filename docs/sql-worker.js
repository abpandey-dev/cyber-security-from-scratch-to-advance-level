// Runs SQL away from the page, so a slow query can be stopped.
importScripts("data.js", "lib/sql-wasm.js");

const MAX_ROWS = 5000;
const engine = initSqlJs({ locateFile: (file) => "lib/" + file });

function openDatabase(SQL, seed) {
  const db = new SQL.Database();
  const { tables } = LAB.build(seed);
  for (const [name, columns] of Object.entries(LAB.SCHEMA)) {
    db.run("CREATE TABLE " + name + " (" + columns.map((c) => c.join(" ")).join(", ") + ")");
    db.run("BEGIN");
    const insert = db.prepare("INSERT INTO " + name + " VALUES (" + columns.map(() => "?").join(",") + ")");
    for (const row of tables[name]) insert.run(row);
    insert.free();
    db.run("COMMIT");
  }
  return db;
}

function run(SQL, code, seed) {
  const db = openDatabase(SQL, seed);
  try {
    let last = { columns: null, rows: [] };
    for (const statement of db.iterateStatements(code)) {
      const columns = statement.getColumnNames();
      const rows = [];
      while (statement.step()) {
        if (rows.length < MAX_ROWS) rows.push(statement.get());
        else return { error: "The result has more than " + MAX_ROWS + " rows. Check your JOIN or add a filter." };
      }
      if (columns.length) last = { columns, rows };
    }
    return last;
  } catch (error) {
    return { error: String(error.message || error) };
  } finally {
    db.close();
  }
}

self.onmessage = async ({ data }) => {
  try {
    const SQL = await engine;
    postMessage({ type: "started", id: data.id });
    postMessage({ type: "done", id: data.id, runs: data.seeds.map((seed) => run(SQL, data.code, seed)) });
  } catch (error) {
    postMessage({ type: "failed", id: data.id, message: "The SQL engine could not load. Refresh the page and try again." });
  }
};
