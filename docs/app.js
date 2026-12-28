(function () {
  "use strict";

  const LESSONS = "https://github.com/abpandey-dev/cyber-security-from-scratch-to-advance-level/blob/main/lessons/";
  const TIME_LIMIT = 10000;
  const SHOWN_ROWS = 100;
  const { CASES, SCHEMA } = LAB;
  const mainData = LAB.build(LAB.MAIN_SEED);
  const hiddenData = LAB.build(LAB.HIDDEN_SEED);
  const $ = (id) => document.getElementById(id);

  // ---------- Saved progress ----------
  const STORE = "log-investigation-lab";
  const state = { current: CASES[0].id, language: "sql", solved: {}, code: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(STORE)) || {};
    if (CASES.some((c) => c.id === saved.current)) state.current = saved.current;
    if (saved.language === "python") state.language = "python";
    Object.assign(state.solved, saved.solved);
    Object.assign(state.code, saved.code);
  } catch (error) { /* Private browsing or damaged data: start fresh. */ }
  const save = () => {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (error) { /* Progress is kept until the page closes. */ }
  };

  const active = () => CASES.find((c) => c.id === state.current);
  const codeKey = () => state.current + ":" + state.language;
  const starter = (testCase) => state.language === "sql"
    ? "SELECT *\nFROM " + testCase.table + "\nLIMIT 10;"
    : "# " + testCase.table + " is a list of dictionaries.\n# Put your answer in a variable called result.\n\nprint(" + testCase.table + "[0])\n\nresult = []";

  // ---------- Small page helpers ----------
  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function showTable(target, columns, rows) {
    const table = element("table");
    const head = element("tr");
    columns.forEach((name) => { const cell = element("th", name); cell.scope = "col"; head.append(cell); });
    const top = element("thead");
    top.append(head);
    const body = element("tbody");
    for (const row of rows) {
      const line = element("tr");
      row.forEach((value) => line.append(element("td", value === null ? "NULL" : String(value))));
      body.append(line);
    }
    table.append(top, body);
    target.replaceChildren(table);
  }

  function showStatus(kind, title, text, isCode) {
    const box = element("div", undefined, kind);
    box.append(element("strong", title));
    if (text) box.append(element(isCode ? "pre" : "span", text));
    $("status").replaceChildren(box);
  }

  function clearResult() {
    $("status").replaceChildren();
    $("result").replaceChildren();
    $("result-note").textContent = "";
    $("printed").hidden = true;
    $("next").hidden = true;
  }

  // ---------- Cases ----------
  function drawCases() {
    const done = CASES.filter((c) => state.solved[c.id]).length;
    $("progress").textContent = done + " of " + CASES.length + " cases solved";
    $("case-list").replaceChildren(...CASES.map((testCase, i) => {
      const item = element("li");
      const button = element("button");
      button.type = "button";
      const solved = Boolean(state.solved[testCase.id]);
      button.append(element("span", solved ? "\u2713" : String(i + 1), solved ? "solved" : ""), element("span", testCase.title),
        element("small", testCase.level + (solved ? ", solved" : "")));
      if (testCase.id === state.current) button.setAttribute("aria-current", "true");
      button.addEventListener("click", () => openCase(testCase.id));
      item.append(button);
      return item;
    }));
    $("case-select").replaceChildren(...CASES.map((testCase, i) => {
      const option = element("option", (i + 1) + ". " + testCase.title + (state.solved[testCase.id] ? " (solved)" : ""));
      option.value = testCase.id;
      option.selected = testCase.id === state.current;
      return option;
    }));
  }

  function openCase(id) {
    stop();
    state.current = id;
    save();
    const testCase = active();
    $("case-level").textContent = "Case " + (CASES.indexOf(testCase) + 1) + ", " + testCase.level.toLowerCase();
    $("case-title").textContent = testCase.title;
    $("case-story").textContent = testCase.story;
    $("case-task").textContent = testCase.task;
    $("case-columns").textContent = testCase.columns.join(", ");
    $("case-lesson").href = LESSONS + testCase.lesson;
    drawCases();
    showSample(testCase.table);
    drawEditor();
  }

  function showSample(name) {
    $("table-tabs").replaceChildren(...Object.keys(SCHEMA).map((table) => {
      const button = element("button", table);
      button.type = "button";
      button.setAttribute("aria-pressed", String(table === name));
      button.addEventListener("click", () => {
        showSample(table);
        [...$("table-tabs").children].find((b) => b.textContent === table).focus();
      });
      return button;
    }));
    const rows = mainData.tables[name];
    $("table-note").textContent = rows.length + " rows. ts is the time in seconds, and time is the same moment in UTC. First 8 rows:";
    showTable($("table-sample"), SCHEMA[name].map((c) => c[0]), rows.slice(0, 8));
  }

  // ---------- Editor ----------
  function drawEditor() {
    const isSql = state.language === "sql";
    $("use-sql").setAttribute("aria-pressed", String(isSql));
    $("use-python").setAttribute("aria-pressed", String(!isSql));
    $("editor-help").textContent = isSql
      ? "Write a SQLite query. The last SELECT is your answer."
      : "Put your answer in result. The first run downloads Python (about 12 MB).";
    $("editor").value = state.code[codeKey()] ?? starter(active());
    $("hint-text").hidden = true;
    $("solution-box").hidden = true;
    $("hint").textContent = "Show hint";
    $("solution").textContent = "Show solution";
    clearResult();
  }

  function setLanguage(language) {
    if (state.language === language) return;
    stop();
    state.language = language;
    save();
    drawEditor();
  }

  $("editor").addEventListener("input", () => { state.code[codeKey()] = $("editor").value; save(); });

  let tabLeaves = false; // Esc, then Tab, moves out of the editor.
  $("editor").addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      if (!$("run").disabled) execute(false);
    } else if (event.key === "Escape") {
      tabLeaves = true;
    } else if (event.key === "Tab" && !event.shiftKey && !tabLeaves) {
      event.preventDefault();
      const box = event.target;
      box.setRangeText("    ", box.selectionStart, box.selectionEnd, "end");
      box.dispatchEvent(new Event("input"));
    } else {
      tabLeaves = false;
    }
  });

  // ---------- Running code ----------
  const workers = {};
  let job = null;
  let nextId = 1;

  function worker(language) {
    if (!workers[language]) {
      const made = language === "sql" ? new Worker("sql-worker.js") : new Worker("python-worker.js", { type: "module" });
      made.onmessage = ({ data }) => receive(data);
      made.onerror = () => {
        discard(language);
        if (job && job.language === language) finish(() => showStatus("bad", "The code engine stopped.", "Run it again. If it keeps happening, refresh the page."));
      };
      workers[language] = made;
    }
    return workers[language];
  }

  function discard(language) {
    if (workers[language]) workers[language].terminate();
    delete workers[language];
  }

  function setBusy(busy) {
    $("run").disabled = busy;
    $("check").disabled = busy;
  }

  function stop() {
    if (!job) return;
    clearTimeout(job.timer);
    if (job.started) discard(job.language);
    job = null;
    setBusy(false);
  }

  function finish(show) {
    clearTimeout(job.timer);
    job = null;
    setBusy(false);
    show();
  }

  function execute(isCheck) {
    const code = $("editor").value;
    if (!code.trim()) { showStatus("bad", "Write some code first."); return; }
    clearResult();
    setBusy(true);
    job = { id: nextId++, language: state.language, testCase: active(), isCheck, started: false };
    showStatus("", job.language === "python" ? "Starting Python. The first run can take a while." : "Running...");
    worker(job.language).postMessage({ id: job.id, code, seeds: isCheck ? [LAB.MAIN_SEED, LAB.HIDDEN_SEED] : [LAB.MAIN_SEED] });
  }

  function receive(message) {
    if (!job || message.id !== job.id) return;
    if (message.type === "started") {
      job.started = true;
      showStatus("", "Running...");
      job.timer = setTimeout(() => {
        discard(job.language);
        finish(() => showStatus("bad", "Stopped after 10 seconds.", "Look for an endless loop, or a JOIN without a condition."));
      }, TIME_LIMIT);
    } else if (message.type === "failed") {
      discard(job.language);
      finish(() => showStatus("bad", message.message));
    } else {
      const { testCase, isCheck, language } = job;
      finish(() => report(testCase, isCheck, language, message.runs));
    }
  }

  function report(testCase, isCheck, language, runs) {
    const first = runs[0];
    if (first.output) {
      $("printed").textContent = first.output;
      $("printed").hidden = false;
    }
    if (first.error) { showStatus("bad", "Your code has an error.", first.error, true); return; }
    if (first.columns) {
      const width = first.rows.length ? first.rows[0].length : 0;
      const columns = language === "python" && width > 1 ? first.rows[0].map((_, i) => "result " + (i + 1)) : first.columns;
      $("result-note").textContent = first.rows.length + (first.rows.length === 1 ? " row" : " rows") +
        (first.rows.length > SHOWN_ROWS ? ", showing the first " + SHOWN_ROWS : "") + ".";
      if (first.rows.length) showTable($("result"), columns, first.rows.slice(0, SHOWN_ROWS));
    }
    if (!isCheck) { showStatus("", "Finished.", "Use Check answer when you are ready."); return; }
    if (!first.columns) {
      showStatus("bad", "No answer found.", language === "sql" ? "End with a SELECT." : "Put your answer in a variable called result.");
      return;
    }
    const answer = LAB.compare(first.rows, LAB.expected(testCase, mainData), testCase.columns);
    if (!answer.ok) { showStatus("bad", "Not yet.", answer.message); return; }

    // The second dataset has different names and addresses.
    const second = runs[1];
    if (second.error || !second.columns || !LAB.compare(second.rows, LAB.expected(testCase, hiddenData), testCase.columns).ok) {
      showStatus("bad", "Right for these logs, but not for new ones.", "A second set of logs has different names and addresses. Remove any fixed values and follow the rule in the task.");
      return;
    }
    state.solved[testCase.id] = true;
    save();
    drawCases();
    const allDone = CASES.every((c) => state.solved[c.id]);
    showStatus("good", allDone ? "Correct. You solved every case." : "Correct. It also works on a second set of logs.", testCase.learn);
    $("next").hidden = CASES.indexOf(testCase) === CASES.length - 1;
  }

  // ---------- Buttons ----------
  $("run").addEventListener("click", () => execute(false));
  $("check").addEventListener("click", () => execute(true));
  $("use-sql").addEventListener("click", () => setLanguage("sql"));
  $("use-python").addEventListener("click", () => setLanguage("python"));
  $("case-select").addEventListener("change", (event) => openCase(event.target.value));
  $("reset").addEventListener("click", () => { stop(); delete state.code[codeKey()]; save(); drawEditor(); $("editor").focus(); });
  $("hint").addEventListener("click", () => {
    const box = $("hint-text");
    box.textContent = active().hint;
    box.hidden = !box.hidden;
    $("hint").textContent = box.hidden ? "Show hint" : "Hide hint";
  });
  $("solution").addEventListener("click", () => {
    const box = $("solution-box");
    $("solution-text").textContent = active()[state.language];
    box.hidden = !box.hidden;
    $("solution").textContent = box.hidden ? "Show solution" : "Hide solution";
  });
  $("next").addEventListener("click", () => {
    openCase(CASES[CASES.indexOf(active()) + 1].id);
    $("case-title").tabIndex = -1;
    $("case-title").focus();
    window.scrollTo(0, 0);
  });

  openCase(state.current);
})();
