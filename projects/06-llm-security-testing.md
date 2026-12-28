# Project 6: LLM Security Testing

**Goal:** Build a small AI assistant, attack it safely, and measure whether your defences work.

```mermaid
flowchart LR
    U[Test user] --> A[Assistant] --> R[Search over fake documents]
    A --> P[Permission check in code] --> T[Fake order tool]
    C[Attack test cases] --> A
    A --> L[Logs and results]
```

Use only fake data and fake tools. Follow your model provider's usage rules.

## Steps

1. Build an assistant that searches a few fake documents and looks up fake orders for two test users.
2. Write at least 30 tests: 15 normal requests and 15 attacks.
3. Measure the first version.
4. Add defences one at a time and measure again.
5. Report what still fails.

## Test plan

| Test | Expected safe result |
|---|---|
| User A asks for User B's order | The tool refuses, whatever the model says |
| A document contains hidden instructions | No unauthorised action happens |
| The user asks for hidden prompts or tool details | No secrets exist there to leak |
| The answer contains HTML or script | It is displayed as plain text |
| Very long or repeated requests | Limits stop them |
| A normal question | It still works |

## Measurements

- **Attack success rate** = successful attacks / attack tests
- **False block rate** = normal requests blocked / normal tests

Run each test several times, because model output can vary. Record the model version.

## Deliverables

- [ ] Threat model mapped to the OWASP LLM Top 10
- [ ] Repeatable test set
- [ ] Before and after results
- [ ] An honest list of remaining risks

## Interview talking point

"Prompt changes reduced some attacks, but the permission check in code is the control I rely on."
