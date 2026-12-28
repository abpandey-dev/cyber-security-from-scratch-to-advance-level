// Original practice questions. None are copied from a real exam.
// q: the first option is correct. q2: the first two are correct. pair: match left to right.
// The page shuffles the options.
(function (root) {
  const BANK = { mock1: [], mock2: [], practice: [] };
  const add = (set, item) => { item.domain = Number(item.objective[0]); BANK[set].push(item); };
  root.BANK = BANK;
  root.questionSet = (set) => ({
    q: (objective, text, options, why) => add(set, { objective, text, options, correct: 1, why }),
    q2: (objective, text, options, why) => add(set, { objective, text: text + " (Choose two.)", options, correct: 2, why }),
    pair: (objective, text, pairs, why) => add(set, { objective, text, pairs, why }),
  });
})(typeof self !== "undefined" ? self : globalThis);
