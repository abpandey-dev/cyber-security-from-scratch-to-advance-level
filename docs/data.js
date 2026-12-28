// Sample logs and cases. All people, addresses and domains are made up.
(function (root) {
  "use strict";

  const DAY0 = 1767225600; // 2026-01-01 00:00:00 UTC
  const DAY = 86400;
  const HOUR = 3600;

  function random(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const NAMES = ["asha", "ben", "carla", "deepak", "elena", "farid", "grace", "hiro", "isha", "jonas",
    "kavya", "liam", "meera", "noah", "olga", "priya", "quinn", "rahul", "sofia", "tariq"];
  const PAGES = ["/", "/products", "/cart", "/login", "/about", "/help", "/search"];
  const SITES = ["mail.example", "news.example", "docs.example", "chat.example", "maps.example",
    "video.example", "bank.example", "travel.example", "music.example", "photos.example"];

  function build(seed) {
    const rand = random(seed);
    const int = (low, high) => low + Math.floor(rand() * (high - low + 1));
    const shuffle = (list) => {
      const copy = list.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = int(0, i);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };
    const hex = (length) => Array.from({ length }, () => "0123456789abcdef"[int(0, 15)]).join("");
    const hosts = shuffle(Array.from({ length: 250 }, (_, i) => i + 2));
    const outsideIp = (() => {
      let used = 0;
      return () => (used % 2 ? "203.0.113." : "198.51.100.") + hosts[used++];
    })();

    // ---------- Logins ----------
    const auth = [];
    const login = (ts, username, ip, country, outcome) => auth.push([ts, username, ip, country, outcome]);
    const people = shuffle(NAMES);
    const [bruteVictim, slowVictim, traveller, realTraveller, forgetful] = people;
    const others = people.slice(5);
    const home = Object.fromEntries(NAMES.map((name, i) => [name, "10.0.1." + (i + 10)]));

    for (const name of NAMES) {
      const typoDay = int(0, 9); // 5 to 9 means no typo this week
      for (let day = 0; day < 5; day++) {
        const ts = DAY0 + day * DAY + int(8 * HOUR, 10 * HOUR);
        if (day === typoDay && name !== forgetful) login(ts - 20, name, home[name], "IN", "failure");
        login(ts, name, home[name], "IN", "success");
      }
    }
    const bruteIp = outsideIp();
    let start = DAY0 + 2 * HOUR;
    for (let i = 0; i < 14; i++) login(start + i * 25, bruteVictim, bruteIp, "NL", "failure");
    login(start + 14 * 25, bruteVictim, bruteIp, "NL", "success");

    const guessIp = outsideIp();
    start = DAY0 + 3 * DAY + 22 * HOUR;
    for (let i = 0; i < 6; i++) login(start + i * 70, slowVictim, guessIp, "BR", "failure");
    login(start + 6 * 70, slowVictim, guessIp, "BR", "success");

    const sprayIp = outsideIp();
    start = DAY0 + DAY + 3 * HOUR;
    others.slice(0, 12).forEach((name, i) => login(start + i * 60, name, sprayIp, "RO", "failure"));

    start = DAY0 + 2 * DAY + 15 * HOUR;
    login(start, traveller, home[traveller], "IN", "success");
    login(start + 1800, traveller, outsideIp(), "DE", "success");

    // Harmless events that look suspicious.
    login(start, realTraveller, home[realTraveller], "IN", "success");
    login(start + 11 * HOUR, realTraveller, outsideIp(), "GB", "success");
    for (let i = 0; i < 4; i++) login(start + i * 30, forgetful, home[forgetful], "IN", "failure");
    login(start + 150, forgetful, home[forgetful], "IN", "success");
    others.slice(-7).forEach((name, i) => login(DAY0 + 4 * DAY + 13 * HOUR + i * 200, name, "10.0.9.1", "IN", "failure"));
    for (let i = 0; i < 6; i++) login(DAY0 + 2 * DAY + i * HOUR, "backup_svc", "10.0.5.5", "IN", "failure");
    login(DAY0 + 2 * DAY + 7 * HOUR, "backup_svc", "10.0.5.5", "IN", "success");

    // ---------- Web requests ----------
    const web = [];
    const request = (ts, ip, method, path, status, bytes) => web.push([ts, ip, method, path, status, bytes]);
    for (let i = 0; i < 25; i++) {
      const ip = outsideIp();
      let ts = DAY0 + int(0, 4) * DAY + int(6 * HOUR, 20 * HOUR);
      for (let j = int(8, 16); j > 0; j--) {
        ts += int(5, 120);
        request(ts, ip, "GET", PAGES[int(0, PAGES.length - 1)], 200, int(2000, 30000));
      }
      if (i % 3 === 0) request(ts + 9, ip, "GET", "/old-page-" + int(1, 9), 404, 310);
      if (i % 2 === 0) request(ts + 20, ip, "GET", "/api/orders/" + int(5000, 5999), 200, 840);
    }
    const scannerIp = outsideIp();
    start = DAY0 + DAY + 4 * HOUR;
    ["/admin", "/.env", "/backup.zip", "/wp-login.php", "/phpmyadmin", "/.git/config", "/config.php", "/test",
      "/old", "/db.sql", "/server-status", "/console", "/api/v1/users", "/debug", "/shell.php", "/setup",
      "/private", "/logs", "/tmp", "/install.php", "/web.config", "/manager/html"]
      .forEach((path, i) => request(start + i * 2, scannerIp, "GET", path, 404, 310));
    const linkCheckerIp = outsideIp();
    for (let i = 0; i < 36; i++) request(start + i * 600, linkCheckerIp, "GET", "/broken-" + (i % 3), 404, 310);

    const orderThief = outsideIp();
    const blockedThief = outsideIp();
    const refresher = outsideIp();
    start = DAY0 + 2 * DAY + 11 * HOUR;
    const firstOrder = int(1000, 4000);
    for (let i = 0; i < 20; i++) {
      request(start + i * 3, orderThief, "GET", "/api/orders/" + (firstOrder + i), 200, 840);
      request(start + i * 4, blockedThief, "GET", "/api/orders/" + (firstOrder + 100 + i), 403, 120);
      request(start + i * 40, refresher, "GET", "/api/orders/" + (firstOrder + 200 + (i % 2)), 200, 840);
    }

    // ---------- DNS ----------
    const dns = [];
    const query = (ts, device, domain) => dns.push([ts, device, domain]);
    const devices = shuffle(Array.from({ length: 15 }, (_, i) => "laptop-" + String(i + 1).padStart(2, "0")));
    for (const device of devices) {
      let ts = DAY0 + 3 * DAY + 8 * HOUR + int(0, HOUR);
      for (let i = 0; i < 16; i++) {
        ts += int(20, 1500);
        query(ts, device, SITES[(i + int(0, 2)) % SITES.length]);
      }
    }
    const [tunnelDevice, cdnDevice, beaconDevice, mailDevice, shortDevice] = devices;
    start = DAY0 + 3 * DAY + 12 * HOUR;
    for (let i = 0; i < 40; i++) query(start + i * 5, tunnelDevice, hex(36) + ".t.sync-files.example");
    for (let i = 0; i < 8; i++) query(start + i * 30, cdnDevice, hex(36) + ".cdn-images.example");
    const beaconDomain = ["update-check", "status-ping", "time-service"][int(0, 2)] + ".example";
    for (let i = 0; i < 24; i++) query(start + i * 300 + int(0, 4), beaconDevice, beaconDomain);
    let ts = start;
    for (let i = 0; i < 20; i++) query((ts += int(60, 900)), mailDevice, "mailbox.example");
    for (let i = 0; i < 5; i++) query(start + i * 300, shortDevice, "weather.example");

    const finish = (rows) => rows
      .sort((a, b) => a[0] - b[0])
      .map((row, i) => [i + 1, row[0], new Date(row[0] * 1000).toISOString().slice(0, 19).replace("T", " "), ...row.slice(1)]);

    return {
      tables: { auth_events: finish(auth), web_requests: finish(web), dns_queries: finish(dns) },
      planted: {
        busy: [bruteVictim, slowVictim, "backup_svc"], brute: [bruteIp], spray: [sprayIp],
        compromised: [bruteVictim, slowVictim], travel: [traveller], scanner: [scannerIp],
        idor: [orderThief], tunnel: [tunnelDevice], beacon: [[beaconDevice, beaconDomain]],
      },
    };
  }

  const SCHEMA = {
    auth_events: [["event_id", "INTEGER"], ["ts", "INTEGER"], ["time", "TEXT"], ["username", "TEXT"],
      ["src_ip", "TEXT"], ["country", "TEXT"], ["outcome", "TEXT"]],
    web_requests: [["request_id", "INTEGER"], ["ts", "INTEGER"], ["time", "TEXT"], ["src_ip", "TEXT"],
      ["method", "TEXT"], ["path", "TEXT"], ["status", "INTEGER"], ["bytes", "INTEGER"]],
    dns_queries: [["query_id", "INTEGER"], ["ts", "INTEGER"], ["time", "TEXT"], ["device", "TEXT"], ["domain", "TEXT"]],
  };

  const CASES = [
    {
      id: "count-failures", level: "Easy", title: "Count the failures", table: "auth_events",
      story: "Your first day in the SOC. The team lead asks how noisy the login system was this week.",
      task: "How many failed logins are in the log? Return one number.",
      columns: ["failures"], lesson: "04-python-and-sql.md",
      hint: "Keep only rows where outcome is 'failure', then count them.",
      sql: "SELECT COUNT(*) AS failures\nFROM auth_events\nWHERE outcome = 'failure';",
      python: "result = sum(e[\"outcome\"] == \"failure\" for e in auth_events)",
      learn: "A raw count sets a baseline. It does not tell you whether an attack happened.",
    },
    {
      id: "busy-accounts", level: "Easy", title: "Accounts under pressure", table: "auth_events", planted: "busy",
      story: "Some accounts fail to log in far more often than others.",
      task: "Find every username with 5 or more failed logins.",
      columns: ["username"], lesson: "04-python-and-sql.md",
      hint: "GROUP BY username. Filter the groups with HAVING, not WHERE.",
      sql: "SELECT username\nFROM auth_events\nWHERE outcome = 'failure'\nGROUP BY username\nHAVING COUNT(*) >= 5;",
      python: "from collections import Counter\n\nfailures = Counter(e[\"username\"] for e in auth_events if e[\"outcome\"] == \"failure\")\nresult = [user for user, count in failures.items() if count >= 5]",
      learn: "One of these is backup_svc, a scheduled job with an old password. Many failures are a clue, not proof of an attack.",
    },
    {
      id: "brute-force", level: "Easy", title: "Brute force", table: "auth_events", planted: "brute",
      story: "Someone is trying many passwords against one account.",
      task: "Find every src_ip with 10 or more failures against a single username.",
      columns: ["src_ip"], lesson: "07-how-attacks-work.md",
      hint: "Group by both src_ip and username. Grouping by src_ip alone also catches a different kind of attack.",
      sql: "SELECT src_ip\nFROM auth_events\nWHERE outcome = 'failure'\nGROUP BY src_ip, username\nHAVING COUNT(*) >= 10;",
      python: "from collections import Counter\n\npairs = Counter((e[\"src_ip\"], e[\"username\"]) for e in auth_events if e[\"outcome\"] == \"failure\")\nresult = [ip for (ip, user), count in pairs.items() if count >= 10]",
      learn: "Brute force is many passwords against one account (ATT&CK T1110.001).",
    },
    {
      id: "password-spray", level: "Medium", title: "Password spray", table: "auth_events", planted: "spray",
      story: "Account lockout never triggered, but one address touched a lot of accounts.",
      task: "Find every src_ip that failed against 8 or more different usernames.",
      columns: ["src_ip"], lesson: "12-detection-engineering.md",
      hint: "Count different usernames for each src_ip: COUNT(DISTINCT username).",
      sql: "SELECT src_ip\nFROM auth_events\nWHERE outcome = 'failure'\nGROUP BY src_ip\nHAVING COUNT(DISTINCT username) >= 8;",
      python: "from collections import defaultdict\n\nusers = defaultdict(set)\nfor e in auth_events:\n    if e[\"outcome\"] == \"failure\":\n        users[e[\"src_ip\"]].add(e[\"username\"])\nresult = [ip for ip, names in users.items() if len(names) >= 8]",
      learn: "The office address 10.0.9.1 failed for 7 users and just missed the limit. Shared addresses are a common cause of false positives.",
    },
    {
      id: "compromised", level: "Medium", title: "They got in", table: "auth_events", planted: "compromised",
      story: "Failures are noise. A success straight after them may be a break-in.",
      task: "Find every username with a successful login that had 5 or more failures from the same src_ip in the 10 minutes (600 seconds) before it.",
      columns: ["username"], lesson: "11-soc-and-siem.md",
      hint: "Join auth_events to itself: one copy for the success, one for the failures. Match username, src_ip and a time range.",
      sql: "SELECT DISTINCT s.username\nFROM auth_events s\nJOIN auth_events f\n  ON f.username = s.username\n AND f.src_ip = s.src_ip\n AND f.ts BETWEEN s.ts - 600 AND s.ts\nWHERE s.outcome = 'success'\n  AND f.outcome = 'failure'\nGROUP BY s.event_id\nHAVING COUNT(*) >= 5;",
      python: "result = set()\nfor s in auth_events:\n    if s[\"outcome\"] != \"success\":\n        continue\n    failures = [\n        f for f in auth_events\n        if f[\"outcome\"] == \"failure\"\n        and f[\"username\"] == s[\"username\"]\n        and f[\"src_ip\"] == s[\"src_ip\"]\n        and s[\"ts\"] - 600 <= f[\"ts\"] <= s[\"ts\"]\n    ]\n    if len(failures) >= 5:\n        result.add(s[\"username\"])",
      learn: "Next steps would be to end sessions, reset the credentials and check what the account did after the login.",
    },
    {
      id: "impossible-travel", level: "Medium", title: "Impossible travel", table: "auth_events", planted: "travel",
      story: "A person cannot be in two distant countries at almost the same time.",
      task: "Find every username whose successful login came from a different country than their previous successful login, 2 hours (7200 seconds) or less later.",
      columns: ["username"], lesson: "12-detection-engineering.md",
      hint: "Use LAG(country) and LAG(ts) OVER (PARTITION BY username ORDER BY ts) in an inner query, then compare.",
      sql: "SELECT DISTINCT username\nFROM (\n  SELECT username, country, ts,\n         LAG(country) OVER (PARTITION BY username ORDER BY ts) AS last_country,\n         LAG(ts) OVER (PARTITION BY username ORDER BY ts) AS last_ts\n  FROM auth_events\n  WHERE outcome = 'success'\n)\nWHERE country <> last_country\n  AND ts - last_ts <= 7200;",
      python: "last = {}\nresult = set()\nfor e in sorted(auth_events, key=lambda e: e[\"ts\"]):\n    if e[\"outcome\"] != \"success\":\n        continue\n    previous = last.get(e[\"username\"])\n    if previous and previous[\"country\"] != e[\"country\"] and e[\"ts\"] - previous[\"ts\"] <= 7200:\n        result.add(e[\"username\"])\n    last[e[\"username\"]] = e",
      learn: "A VPN can cause the same pattern. Check the device, the MFA result and the address owner before you decide.",
    },
    {
      id: "web-scanner", level: "Medium", title: "The web scanner", table: "web_requests", planted: "scanner",
      story: "Someone is guessing the names of hidden files on the web server.",
      task: "Find every src_ip that received status 404 for 15 or more different paths.",
      columns: ["src_ip"], lesson: "08-web-security.md",
      hint: "Another address has more 404s, but keeps asking for the same three pages. Count different paths.",
      sql: "SELECT src_ip\nFROM web_requests\nWHERE status = 404\nGROUP BY src_ip\nHAVING COUNT(DISTINCT path) >= 15;",
      python: "from collections import defaultdict\n\npaths = defaultdict(set)\nfor r in web_requests:\n    if r[\"status\"] == 404:\n        paths[r[\"src_ip\"]].add(r[\"path\"])\nresult = [ip for ip, found in paths.items() if len(found) >= 15]",
      learn: "Look at the paths too. Requests for /.env and /.git/config show that the visitor is searching for secrets.",
    },
    {
      id: "stolen-orders", level: "Medium", title: "Other people's orders", table: "web_requests", planted: "idor",
      story: "A customer noticed that changing the number in an order link shows someone else's order.",
      task: "Find every src_ip that successfully opened (status 200) 8 or more different paths starting with /api/orders/.",
      columns: ["src_ip"], lesson: "27-software-and-api-weaknesses.md",
      hint: "Use path LIKE '/api/orders/%'. Check the status, because one address tried the same thing and was refused.",
      sql: "SELECT src_ip\nFROM web_requests\nWHERE path LIKE '/api/orders/%'\n  AND status = 200\nGROUP BY src_ip\nHAVING COUNT(DISTINCT path) >= 8;",
      python: "from collections import defaultdict\n\norders = defaultdict(set)\nfor r in web_requests:\n    if r[\"path\"].startswith(\"/api/orders/\") and r[\"status\"] == 200:\n        orders[r[\"src_ip\"]].add(r[\"path\"])\nresult = [ip for ip, found in orders.items() if len(found) >= 8]",
      learn: "This is broken access control (OWASP A01). The real fix is an ownership check on every request.",
    },
    {
      id: "dns-tunnel", level: "Hard", title: "Data hidden in DNS", table: "dns_queries", planted: "tunnel",
      story: "The firewall blocks uploads, so an attacker hides stolen data inside long domain names.",
      task: "Find every device that looked up 20 or more different domains longer than 45 characters.",
      columns: ["device"], lesson: "02-networking.md",
      hint: "LENGTH(domain) gives the size. One device has a few long names from an image service, so the count matters.",
      sql: "SELECT device\nFROM dns_queries\nWHERE LENGTH(domain) > 45\nGROUP BY device\nHAVING COUNT(DISTINCT domain) >= 20;",
      python: "from collections import defaultdict\n\nlong_names = defaultdict(set)\nfor q in dns_queries:\n    if len(q[\"domain\"]) > 45:\n        long_names[q[\"device\"]].add(q[\"domain\"])\nresult = [device for device, names in long_names.items() if len(names) >= 20]",
      learn: "Content delivery and security tools also use long names. Check the domain's owner and age.",
    },
    {
      id: "beacon", level: "Hard", title: "The heartbeat", table: "dns_queries", planted: "beacon",
      story: "Malware often calls home on a timer. People do not browse with that kind of rhythm.",
      task: "Find each device and domain pair with 10 or more lookups where the longest and shortest gap between lookups differ by 10 seconds or less.",
      columns: ["device", "domain"], lesson: "12-detection-engineering.md",
      hint: "First find each gap: ts - LAG(ts) OVER (PARTITION BY device, domain ORDER BY ts). Then group and compare MAX(gap) - MIN(gap).",
      sql: "WITH gaps AS (\n  SELECT device, domain,\n         ts - LAG(ts) OVER (PARTITION BY device, domain ORDER BY ts) AS gap\n  FROM dns_queries\n)\nSELECT device, domain\nFROM gaps\nGROUP BY device, domain\nHAVING COUNT(*) >= 10\n   AND MAX(gap) - MIN(gap) <= 10;",
      python: "from collections import defaultdict\n\ntimes = defaultdict(list)\nfor q in dns_queries:\n    times[(q[\"device\"], q[\"domain\"])].append(q[\"ts\"])\n\nresult = []\nfor pair, stamps in times.items():\n    stamps.sort()\n    gaps = [b - a for a, b in zip(stamps, stamps[1:])]\n    if len(stamps) >= 10 and max(gaps) - min(gaps) <= 10:\n        result.append(pair)",
      learn: "Real update tools also call home on a timer. Attackers add random delay (jitter) to break simple rules like this one.",
    },
  ];

  function expected(testCase, data) {
    if (testCase.id === "count-failures") {
      return [[data.tables.auth_events.filter((row) => row[6] === "failure").length]];
    }
    return data.planted[testCase.planted].map((value) => (Array.isArray(value) ? value : [value]));
  }

  // Compare rows as sets. Order, duplicates and column names do not matter.
  function compare(rows, answer, columns) {
    if (rows.length && rows[0].length !== columns.length) {
      return { ok: false, message: "Return only " + (columns.length > 1 ? "these columns, in this order: " : "this column: ") + columns.join(", ") + "." };
    }
    const key = (row) => JSON.stringify(row.map(String));
    const found = new Set(rows.map(key));
    const wanted = new Set(answer.map(key));
    const extra = [...found].filter((k) => !wanted.has(k)).map((k) => JSON.parse(k).join(", "));
    const missed = [...wanted].filter((k) => !found.has(k)).length;
    if (!extra.length && !missed) return { ok: true, message: "" };
    if (columns[0] === "failures") return { ok: false, message: found.size ? "That is not the right number." : "Your answer is empty." };
    const parts = [];
    if (!found.size) parts.push("Your answer is empty.");
    if (extra.length) parts.push("False positives (" + extra.length + "): " + extra.slice(0, 5).join("; ") + (extra.length > 5 ? "; ..." : "") + ".");
    if (missed) parts.push("Missed: " + missed + ".");
    return { ok: false, message: parts.join(" ") };
  }

  root.LAB = { build, expected, compare, SCHEMA, CASES, MAIN_SEED: 7, HIDDEN_SEED: 13 };
})(typeof self !== "undefined" ? self : globalThis);
