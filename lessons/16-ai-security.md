# Lesson 16: AI and LLM Security

**Level:** Advanced | **Goal:** Test and protect applications that use AI models.

AI was the most cited team skill need (41%) in the [2026 ISC2 workforce study](https://www.isc2.org/Insights/2026/12/5-takeaways-from-the-2026-isc2-cybersecurity-workforce-study), ahead of cloud security (31%) and security operations (28%).

## Why AI applications are different

In normal code, instructions and data can be kept separate. An LLM reads both as text, so data can act like an instruction.

```mermaid
flowchart LR
    U[User request] --> L[LLM]
    D[Web page or document with hidden instructions] --> L
    L --> T{Tool call}
    T --> G[Permission check outside the model]
    G -->|Allowed| A[Action]
    G -->|High impact| H[Human approval]
    G -->|Not allowed| X[Block and log]
```

- **Direct prompt injection:** the user types the malicious instruction.
- **Indirect prompt injection:** it is hidden in content that the model reads, such as an email or a web page.

## OWASP Top 10 for LLM Applications 2026

| ID | Risk | In simple words |
|---|---|---|
| LLM01 | Prompt Injection | Text changes what the model does |
| LLM02 | Sensitive Information Disclosure | Private data leaks out |
| LLM03 | Excessive Agency | The AI has too much power |
| LLM04 | Supply Chain | An unsafe model, plugin or dataset |
| LLM05 | Data and Model Poisoning | Bad data changes model behaviour |
| LLM06 | Unbounded Consumption | Uncontrolled use causes cost or downtime |
| LLM07 | Misinformation | Wrong answers are trusted |
| LLM08 | Hidden Context Exposure | Hidden prompts, rules or tool details leak |
| LLM09 | Vector and Embedding Weaknesses | RAG search returns or leaks the wrong data |
| LLM10 | Improper Output Handling | Model output is run or displayed unsafely |

List as reported by the [Cloud Security Alliance](https://cloudsecurityalliance.org/blog/2026/10/21/the-owasp-top-10-for-llm-applications-2026-what-changed-and-why-it-matters). Check the [OWASP GenAI project](https://genai.owasp.org/) for full details. For agents that use tools, also read its Top 10 for Agentic Applications.

## Defences that matter

1. Assume that prompt injection will sometimes work.
2. Enforce permissions in code, outside the model, using the **user's** rights.
3. Give the AI only the tools it needs, with read-only access where possible.
4. Ask for human approval before high-impact actions.
5. Treat model output as untrusted input. Never pass it straight to SQL, a shell or HTML.
6. In RAG systems, apply document permissions **before** retrieval results reach the model.
7. Limit usage, and log prompts and tool calls while protecting personal data.

A stronger system prompt can help, but it is not a security boundary.

## Hands-on

Build [Project 6](../projects/06-llm-security-testing.md).

## Check yourself

1. A chatbot has the instruction "Never show other users' orders". Is that enough?
2. An AI assistant summarises emails and can also send them. What could go wrong?

<details><summary>Show answers</summary>

1. No. The order service must check which user is asking and return only their orders.
2. A malicious email could instruct it to send private data out. Separate the abilities, limit recipients and ask for approval before sending.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** What is LLM01 in the 2026 list?

<details><summary>Show answer</summary>

Prompt Injection.

</details>

**2.** Direct or indirect: hidden instructions in a web page that an AI reads?

<details><summary>Show answer</summary>

Indirect prompt injection.

</details>

### Medium

**3.** An AI writes SQL and the app runs it directly. Name two controls.

<details><summary>Show answer</summary>

Use a read-only account with limited tables, validate or allow-list queries, set limits, and require approval for changes. Any two.

</details>

**4.** Why should a system prompt never contain a password?

<details><summary>Show answer</summary>

It may leak, and the model cannot protect it reliably. Keep secrets in code or a vault, outside the model.

</details>

### Hard

**5.** A support bot can read orders, issue refunds and email anyone. Reduce its power without making it useless.

<details><summary>Show answer</summary>

Read only the logged-in user's orders, let it propose refunds with a limit and human approval, and send email only to the verified customer. Log every tool call.

</details>

**6.** Your attack test succeeds 3 times out of 20. After a fix, it succeeds 0 out of 20. Is the problem solved?

<details><summary>Show answer</summary>

Not proven. The sample is small and output varies. Run more and varied attacks, check that normal use still works, and keep the permission controls outside the model.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 17: Governance, risk and compliance](17-governance-risk-compliance.md)
