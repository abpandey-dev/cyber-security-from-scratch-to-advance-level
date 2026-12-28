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

**Next:** [Lesson 17: Governance, risk and compliance](17-governance-risk-compliance.md)
