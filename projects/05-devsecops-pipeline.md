# Project 5: DevSecOps Pipeline

**Goal:** Stop insecure code before it is released.

```mermaid
flowchart LR
    P[Pull request] --> S[Secret scan] --> A[Code scan] --> D[Dependency scan] --> G{Serious new issue?}
    G -->|Yes| X[Block and explain]
    G -->|No| M[Allow merge]
```

## Steps

1. Create a small Python web app in a new repository.
2. Try the checks on your computer first:

```bash
docker run --rm -v "$PWD:/repo" zricethezav/gitleaks:latest git /repo
```
```bash
docker run --rm -v "$PWD:/src" semgrep/semgrep semgrep scan --config auto --error /src
```
```bash
pip-audit -r requirements.txt
```

3. Run the same checks in GitHub Actions on every pull request.
4. Set `permissions: contents: read` as the default.
5. Pin every third-party action to a full commit SHA, and tools to a fixed version instead of `latest`.
6. Test the pipeline with three branches: an unsafe SQL query, an old vulnerable package and a **fake** secret.
7. Write a rule for exceptions: who approves, the reason and an expiry date.
8. Generate an SBOM and store it with the build.

## Deliverables

- [ ] Working pipeline
- [ ] Evidence that each bad change is blocked
- [ ] Evidence that the corrected version passes
- [ ] A short threat model using STRIDE
- [ ] Notes on false positives and how you handled them

## Interview talking point

Explain how you would add this to a project with 500 old findings. One good answer is to block only **new** serious issues first, then reduce the old ones by priority.
