(function () {
  "use strict";

  const LESSONS = "https://github.com/abpandey-dev/cyber-security-from-scratch-to-advance-level/blob/main/lessons/";
  const MINUTES = 90;
  const TARGET = 80;
  const STORE = "security-plus-mock";
  const app = document.getElementById("app");

  // ---------- Saved state ----------
  let saved = { attempt: null, best: {} };
  try {
    const data = JSON.parse(localStorage.getItem(STORE));
    if (data && typeof data === "object") saved = { attempt: data.attempt || null, best: data.best || {} };
  } catch (error) { /* Private browsing or damaged data: start fresh. */ }
  const save = () => {
    try { localStorage.setItem(STORE, JSON.stringify(saved)); } catch (error) { /* Kept until the page closes. */ }
  };

  // ---------- Helpers ----------
  function el(tag, props, ...children) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(props || {})) {
      if (name === "class") node.className = value;
      else if (name.startsWith("on")) node.addEventListener(name.slice(2), value);
      else if (name in node && name !== "list") node[name] = value;
      else node.setAttribute(name, value);
    }
    node.append(...children.filter((child) => child !== null && child !== undefined));
    return node;
  }
  const button = (text, onclick, className) => el("button", { type: "button", class: className || "", onclick }, text);

  function show(...nodes) {
    app.replaceChildren(...nodes.filter(Boolean));
    window.scrollTo(0, 0);
    const heading = app.querySelector("h2");
    if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
  }

  // The same seed always gives the same order, so a refresh changes nothing.
  function shuffled(count, seed) {
    let state = seed >>> 0;
    const random = () => {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const order = [...Array(count).keys()];
    for (let i = count - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }

  const questionsFor = (set) => set.startsWith("practice-")
    ? BANK.practice.filter((q) => q.domain === Number(set.slice(9)))
    : BANK[set];
  const titleFor = (set) => set.startsWith("practice-") ? "Practice: " + DOMAINS[set.slice(9)].name : "Mock test " + set.slice(4);

  const isAnswered = (question, answer) => Boolean(answer) &&
    (question.pairs ? answer.filter((x) => x !== null && x !== undefined).length === question.pairs.length : answer.length === question.correct);
  const isRight = (question, answer) => isAnswered(question, answer) &&
    (question.pairs ? answer.every((x, i) => x === i) : answer.every((x) => x < question.correct));

  function lessonLinks(objective) {
    const line = el("span", {});
    OBJECTIVES[objective][1].forEach((number, i) => {
      if (i) line.append(", ");
      line.append(el("a", { href: LESSONS + LESSON_FILES[number] }, "Lesson " + number));
    });
    return line;
  }

  // ---------- Home ----------
  let timer = null;

  function home() {
    clearInterval(timer);
    const attempt = saved.attempt;
    const choice = (title, text, set, label) => el("li", { class: "choice" },
      el("div", {}, el("strong", {}, title), el("span", {}, text + (saved.best[set] !== undefined ? ". Best: " + saved.best[set] + "%" : ""))),
      button(label, () => start(set), "main"));
    show(
      el("h2", {}, "Choose a test"),
      attempt ? el("div", { class: "choice" },
        el("div", {}, el("strong", {}, titleFor(attempt.set) + " is not finished"), el("span", {}, "Starting another test replaces it.")),
        button("Continue", openAttempt, "main")) : null,
      el("h3", {}, "Practise by topic"),
      el("p", {}, "10 questions with no timer. You see the explanation after each answer."),
      el("ul", { class: "choices" }, ...Object.entries(DOMAINS).map(([id, d]) => choice(d.name, d.weight + "% of the exam", "practice-" + id, "Practise"))),
      el("h3", {}, "Full mock tests"),
      el("p", {}, "90 questions in 90 minutes, split like the real exam. Answers appear at the end. The real exam also has hands-on tasks, which the matching questions only partly copy."),
      el("ul", { class: "choices" }, choice("Mock test 1", "90 questions, 90 minutes", "mock1", "Start"), choice("Mock test 2", "90 questions, 90 minutes", "mock2", "Start")),
      el("p", { class: "quiet" }, "Aim for " + TARGET + "% or more. This is our study target. CompTIA uses its own scale, with a pass mark of 750 from 100 to 900, so a percentage here cannot predict your real score."),
    );
  }

  function start(set) {
    const isMock = !set.startsWith("practice-");
    saved.attempt = {
      set, seed: Math.floor(Math.random() * 4294967296), index: 0, answers: {}, flags: {}, checked: {},
      end: isMock ? Date.now() + MINUTES * 60000 : null,
    };
    save();
    openAttempt();
  }

  // ---------- Taking a test ----------
  function openAttempt() {
    const attempt = saved.attempt;
    const bank = questionsFor(attempt.set);
    const order = shuffled(bank.length, attempt.seed);
    const isMock = attempt.end !== null;
    clearInterval(timer);

    const clock = el("span", { id: "timer" });
    const tick = () => {
      const left = Math.max(0, Math.ceil((attempt.end - Date.now()) / 1000));
      clock.textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0") + " left";
      clock.className = left < 600 ? "low" : "";
      if (left === 0) finish(true);
    };

    function finish(timeUp) {
      clearInterval(timer);
      saved.attempt = null;
      const right = bank.filter((q, i) => isRight(q, attempt.answers[i])).length;
      const percent = Math.round((right / bank.length) * 100);
      saved.best[attempt.set] = Math.max(percent, saved.best[attempt.set] || 0);
      save();
      results(attempt, bank, order, right, percent, timeUp);
    }

    function draw() {
      const id = order[attempt.index];
      const question = bank[id];
      const locked = Boolean(attempt.checked[id]);
      const answer = attempt.answers[id] || [];
      const problem = el("p", { role: "alert" });
      const setAnswer = (value) => { attempt.answers[id] = value; save(); if (isMock) drawGrid(); };

      const form = el("fieldset", { disabled: locked }, el("legend", {}, question.text));
      if (question.pairs) {
        const rights = shuffled(question.pairs.length, attempt.seed + id + 1);
        question.pairs.forEach(([left], row) => {
          const select = el("select", { id: "match-" + row, onchange: () => {
            setAnswer(question.pairs.map((_, i) => {
              const value = document.getElementById("match-" + i).value;
              return value === "" ? null : Number(value);
            }));
          } }, el("option", { value: "" }, "Choose"), ...rights.map((r) => el("option", { value: String(r) }, question.pairs[r][1])));
          select.value = answer[row] === null || answer[row] === undefined ? "" : String(answer[row]);
          form.append(el("div", { class: "match" }, el("label", { htmlFor: "match-" + row }, left), select));
        });
      } else {
        shuffled(question.options.length, attempt.seed + id + 1).forEach((option) => {
          const input = el("input", { type: question.correct === 1 ? "radio" : "checkbox", name: "answer", value: String(option), checked: answer.includes(option),
            onchange: () => setAnswer([...form.querySelectorAll("input:checked")].map((x) => Number(x.value))) });
          form.append(el("label", { class: "option" }, input, el("span", {}, question.options[option])));
        });
      }

      const last = attempt.index === order.length - 1;
      const move = (step) => { attempt.index += step; save(); draw(); };
      const actions = el("div", { class: "actions" });
      if (isMock) {
        const flag = button(attempt.flags[id] ? "Remove flag" : "Flag for later", () => {
          if (attempt.flags[id]) delete attempt.flags[id]; else attempt.flags[id] = true;
          flag.textContent = attempt.flags[id] ? "Remove flag" : "Flag for later";
          save();
          drawGrid();
        }, "plain");
        actions.append(...[last ? null : button("Next", () => move(1), "main"), attempt.index ? button("Previous", () => move(-1)) : null,
          flag, button("Finish test", confirmFinish, last ? "main" : "plain")].filter(Boolean));
      } else if (locked) {
        actions.append(last ? button("See result", () => finish(false), "main") : button("Next", () => move(1), "main"));
      } else {
        actions.append(button("Check answer", () => {
          if (!isAnswered(question, attempt.answers[id])) {
            problem.textContent = question.pairs ? "Choose an answer for every row." : question.correct === 2 ? "Choose exactly two answers." : "Choose an answer.";
            return;
          }
          attempt.checked[id] = true;
          save();
          draw();
          const feedback = app.querySelector(".feedback");
          feedback.tabIndex = -1;
          feedback.focus({ preventScroll: true });
          feedback.scrollIntoView({ block: "center" });
        }, "main"));
      }

      show(
        el("div", { class: "exam-bar" }, el("strong", {}, titleFor(attempt.set)), isMock ? clock : null),
        el("h2", { class: "quiet" }, "Question " + (attempt.index + 1) + " of " + order.length),
        form, problem,
        locked ? explanation(question, attempt.answers[id]) : null,
        actions,
        isMock ? el("div", { id: "grid-box" }) : el("p", { class: "quiet" }, button("Leave practice", home, "plain")),
      );
      if (isMock) drawGrid();
    }

    function drawGrid() {
      const grid = el("div", { class: "grid" }, ...order.map((id, i) => {
        const done = isAnswered(bank[id], attempt.answers[id]);
        const flagged = Boolean(attempt.flags[id]);
        const cell = button(String(i + 1), () => { attempt.index = i; save(); draw(); }, (done ? "answered " : "") + (flagged ? "flagged" : ""));
        cell.setAttribute("aria-label", "Question " + (i + 1) + (done ? ", answered" : ", not answered") + (flagged ? ", flagged" : ""));
        if (i === attempt.index) cell.setAttribute("aria-current", "true");
        return cell;
      }));
      document.getElementById("grid-box").replaceChildren(el("h3", {}, "All questions"),
        el("p", { class: "quiet" }, "Shaded means answered. A thick border means flagged."), grid);
    }

    function confirmFinish() {
      const open = bank.filter((q, i) => !isAnswered(q, attempt.answers[i])).length;
      show(
        el("div", { class: "exam-bar" }, el("strong", {}, titleFor(attempt.set)), clock),
        el("h2", {}, "Finish the test?"),
        el("p", {}, open ? open + (open === 1 ? " question is" : " questions are") + " not fully answered. Unanswered questions count as wrong, so it is better to guess." : "You answered every question."),
        el("div", { class: "actions" }, button("Finish and see result", () => finish(false), "main"), button("Go back", draw)),
      );
    }

    draw();
    if (isMock) { timer = setInterval(tick, 1000); tick(); }
  }

  // ---------- Feedback and results ----------
  function correctText(question) {
    return question.pairs ? question.pairs.map((p) => p[0] + ": " + p[1]).join("; ") : question.options.slice(0, question.correct).join("; ");
  }
  function givenText(question, answer) {
    if (!answer || !answer.length) return "No answer";
    return question.pairs
      ? question.pairs.map((p, i) => p[0] + ": " + (question.pairs[answer[i]] ? question.pairs[answer[i]][1] : "no answer")).join("; ")
      : answer.map((x) => question.options[x]).join("; ");
  }

  function explanation(question, answer) {
    const right = isRight(question, answer);
    return el("div", { class: "feedback " + (right ? "good" : "bad"), role: "status" },
      el("strong", {}, right ? "Correct" : "Not correct"),
      right ? null : el("p", {}, "Answer: " + correctText(question)),
      el("p", {}, question.why),
      el("p", {}, "Objective " + question.objective + ": ", lessonLinks(question.objective)));
  }

  function results(attempt, bank, order, right, percent, timeUp) {
    const rows = [];
    for (const [id, domain] of Object.entries(DOMAINS)) {
      const mine = bank.map((q, i) => [q, attempt.answers[i]]).filter(([q]) => q.domain === Number(id));
      if (!mine.length) continue;
      const correct = mine.filter(([q, a]) => isRight(q, a)).length;
      rows.push(el("tr", {}, el("td", {}, domain.name), el("td", {}, correct + " of " + mine.length), el("td", {}, Math.round((correct / mine.length) * 100) + "%")));
    }
    const wrong = order.filter((id) => !isRight(bank[id], attempt.answers[id]));
    const weak = {};
    wrong.forEach((id) => { weak[bank[id].objective] = (weak[bank[id].objective] || 0) + 1; });
    const study = Object.entries(weak).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 5);
    const list = el("div", {});
    const fill = (ids) => list.replaceChildren(...ids.map((id) => {
      const question = bank[id];
      const good = isRight(question, attempt.answers[id]);
      return el("article", { class: "review" },
        el("p", { class: "title" }, (order.indexOf(id) + 1) + ". " + question.text),
        el("p", {}, "Your answer: " + givenText(question, attempt.answers[id]) + (good ? " (correct)" : "")),
        good ? null : el("p", {}, "Correct answer: " + correctText(question)),
        el("p", { class: "quiet" }, question.why + " ", lessonLinks(question.objective)));
    }));
    fill(wrong);
    show(
      el("h2", {}, timeUp ? "Time is up. Your result" : "Your result"),
      el("p", { class: "score" }, percent + "%"),
      el("p", {}, right + " of " + bank.length + " correct. " + (percent >= TARGET ? "You reached the " + TARGET + "% target." : "The target is " + TARGET + "%. Study the topics below and try again.")),
      el("table", { class: "results" }, el("thead", {}, el("tr", {}, ...["Topic", "Correct", "Score"].map((t) => el("th", { scope: "col" }, t)))), el("tbody", {}, ...rows)),
      study.length ? el("h3", {}, "Study these first") : null,
      study.length ? el("ul", {}, ...study.map(([id, count]) => el("li", {}, id + " " + OBJECTIVES[id][0] + " (" + count + " wrong): ", lessonLinks(id)))) : null,
      el("div", { class: "actions" }, button("Choose another test", home, "main"), button("Try this test again", () => start(attempt.set))),
      el("h3", {}, "Review"),
      el("div", { class: "actions" }, button("Wrong answers (" + wrong.length + ")", () => fill(wrong)), button("All answers (" + bank.length + ")", () => fill(order))),
      list,
    );
  }

  home();
})();
