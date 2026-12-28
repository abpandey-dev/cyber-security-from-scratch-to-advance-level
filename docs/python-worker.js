// Runs Python away from the page, so an endless loop can be stopped.
import "./data.js";

const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";

const RUNNER = `
import contextlib, io, json, traceback

def _rows(value):
    if value is None:
        return []
    if isinstance(value, dict):
        value = list(value.items())
    if isinstance(value, (str, int, float)):
        value = [value]
    rows = []
    for item in value:
        if isinstance(item, dict):
            item = list(item.values())
        elif not isinstance(item, (list, tuple)):
            item = [item]
        rows.append([cell if isinstance(cell, (str, int, float)) else str(cell) for cell in item])
        if len(rows) > 5000:
            raise ValueError("result has more than 5000 rows")
    return rows

def _run(code, tables):
    space = {"__name__": "__main__", **json.loads(tables)}
    printed = io.StringIO()
    answer = {"columns": None, "rows": []}
    try:
        with contextlib.redirect_stdout(printed):
            exec(compile(code, "your_code.py", "exec"), space)
        if "result" in space:
            answer = {"columns": ["result"], "rows": _rows(space["result"])}
    except BaseException as error:
        trace = error.__traceback__.tb_next if error.__traceback__ else None
        answer = {"error": "".join(traceback.format_exception(type(error), error, trace)).strip()}
    answer["output"] = printed.getvalue()[:20000]
    return json.dumps(answer)
`;

const engine = (async () => {
  const { loadPyodide } = await import(PYODIDE + "pyodide.mjs");
  const pyodide = await loadPyodide({ indexURL: PYODIDE });
  pyodide.runPython(RUNNER);
  return pyodide.globals.get("_run");
})();
engine.catch(() => {}); // reported when code is run

function tablesAsJson(seed) {
  const { tables } = self.LAB.build(seed);
  const named = {};
  for (const [name, columns] of Object.entries(self.LAB.SCHEMA)) {
    named[name] = tables[name].map((row) => Object.fromEntries(columns.map(([column], i) => [column, row[i]])));
  }
  return JSON.stringify(named);
}

self.onmessage = async ({ data }) => {
  let run;
  try {
    run = await engine;
  } catch (error) {
    postMessage({ type: "failed", id: data.id, message: "Python could not load. Check your internet connection, or use SQL instead." });
    return;
  }
  postMessage({ type: "started", id: data.id });
  postMessage({ type: "done", id: data.id, runs: data.seeds.map((seed) => JSON.parse(run(data.code, tablesAsJson(seed)))) });
};
