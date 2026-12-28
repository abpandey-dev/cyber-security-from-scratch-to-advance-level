# Lesson 15: DevSecOps and Supply Chain Security

**Level:** Advanced | **Goal:** Find security problems early and protect how software is built.

## Security in every stage

```mermaid
flowchart LR
    P[Plan: threat model] --> C[Code: secret scan] --> B[Build: SAST and SCA] --> T[Test: DAST]
    T --> D[Deploy: image and IaC scan] --> O[Operate: monitor]
    O --> P
```

| Check | What it examines | Example tool |
|---|---|---|
| **Secret scanning** | Passwords and keys in code | Gitleaks |
| **SAST** | Source code | Semgrep, CodeQL |
| **SCA** | Third-party packages | pip-audit, Dependabot |
| **DAST** | The running application | OWASP ZAP |
| **IaC scanning** | Terraform and cloud templates | Checkov |

## Threat modeling with STRIDE

| Letter | Threat | It breaks |
|---|---|---|
| S | Spoofing | Authentication |
| T | Tampering | Integrity |
| R | Repudiation | Proof of who did it |
| I | Information disclosure | Confidentiality |
| D | Denial of service | Availability |
| E | Elevation of privilege | Authorization |

Ask four questions: What are we building? What can go wrong? What will we do about it? Did we do a good job?

## Supply chain attacks

You can write perfect code and still be attacked through something you trust.

```mermaid
flowchart LR
    A[Attacker] --> P[Public package]
    A --> C[Build tool or CI action]
    A --> M[Maintainer account]
    P --> B[Your build]
    C --> B
    M --> P
    B --> U[Your users]
```

Real examples: **SolarWinds** (2020, a poisoned update), **XZ Utils** (2024, a hidden backdoor), and **tj-actions/changed-files** (2025, a compromised GitHub Action that exposed secrets in build logs).

**Defences**

- Use lock files and pin GitHub Actions to a full commit SHA, since tags can be moved.
- Give build jobs the smallest permissions and short-lived credentials.
- Create an **SBOM**, which is a list of the components in your software.
- Sign what you build and verify it before release.

## If a secret is pushed to Git

1. **Revoke or rotate it first.** Assume it was copied.
2. Check the logs for use.
3. Clean the history if needed.
4. Add secret scanning to prevent a repeat.

Deleting the file is not enough, because the secret stays in the Git history.

## Hands-on

Build [Project 5](../projects/05-devsecops-pipeline.md).

## Check yourself

1. Which finds a vulnerable library version: SAST or SCA?
2. Why pin an action to a SHA instead of `v4`?

<details><summary>Show answers</summary>

1. SCA.
2. A tag can be changed to point to malicious code. A full commit SHA identifies exact content.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** Which tool type finds passwords in code?

<details><summary>Show answer</summary>

A secret scanner.

</details>

**2.** What does the T in STRIDE mean?

<details><summary>Show answer</summary>

Tampering.

</details>

### Medium

**3.** A secret was committed and then deleted in the next commit. Is it safe?

<details><summary>Show answer</summary>

No. It remains in the history. Revoke or rotate it.

</details>

**4.** Which scan can find a missing security header on a running site: SAST or DAST?

<details><summary>Show answer</summary>

DAST.

</details>

### Hard

**5.** A pipeline has 800 old findings and the team ignores it. What do you change?

<details><summary>Show answer</summary>

Block only new serious findings, remove false positives, rank old findings by real risk, give them owners and dates, and track progress.

</details>

**6.** Use STRIDE to list one threat for each letter in a password reset feature.

<details><summary>Show answer</summary>

Example: S, reset for another user; T, change the reset email; R, no log of who reset; I, page reveals whether an account exists; D, flood a user with emails; E, reset an admin account.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 16: AI security](16-ai-security.md)
