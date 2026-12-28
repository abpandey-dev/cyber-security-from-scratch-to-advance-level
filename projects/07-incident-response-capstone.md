# Project 7: Incident Response Capstone

**Goal:** Investigate a realistic case and write a report that both managers and engineers can use.

## Choose a safe dataset

- [Splunk Boss of the SOC datasets](https://github.com/splunk/botsv3)
- [Malware Traffic Analysis exercises](https://www.malware-traffic-analysis.net/training-exercises.html). These may contain real malicious files, so use an isolated VM and never run extracted files.
- Logs you create in your own Project 2 lab

```mermaid
flowchart LR
    Q[Set questions] --> T[Build timeline] --> S[Find scope] --> R[Find entry point] --> C[Recommend containment] --> W[Write report]
```

## Questions to answer

1. What happened first?
2. Which users and devices were affected?
3. How did the attacker get in and move?
4. Was data accessed or stolen? What proves it?
5. What is still unknown?

## Report template

```text
1. Summary: five sentences, no jargon
2. Impact
3. Timeline in UTC, with the source of each event
4. Root cause
5. MITRE ATT&CK mapping
6. Containment and recovery actions
7. Indicators of compromise
8. Lessons, owners and due dates
9. Unknowns and confidence level
```

## Quality check

- [ ] Every claim points to evidence
- [ ] Facts and assumptions are separate
- [ ] Time zones are consistent
- [ ] Another person could repeat your searches
- [ ] Your report includes two new detections

## Interview talking point

Practise telling the story in two minutes: alert, evidence, decision, impact and improvement.
