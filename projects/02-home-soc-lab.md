# Project 2: Home SOC Lab

**Goal:** Collect logs from your own machines, create alerts and investigate them.

```mermaid
flowchart LR
    W[Windows VM and Sysmon] -->|Agent| S[Wazuh server]
    L[Linux VM] -->|Agent| S
    A[Test VM] -->|Safe test activity| W
    A -->|Safe test activity| L
    S --> D[Dashboard and alerts] --> T[Your triage notes]
```

## You need

A computer with about 16 GB of RAM, virtualisation software, and an isolated virtual network. If memory is limited, use only the server and the Linux VM.

## Steps

1. Install Wazuh with the [official quickstart](https://documentation.wazuh.com/current/quickstart.html).
2. Connect a Linux VM and a Windows VM.
3. Install [Sysmon](https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon) on Windows for detailed process logs.
4. Create safe events: failed logins, a new user, a scheduled task.
5. Confirm each event arrives. Record its delay and any missing fields.
6. Write three custom rules and map each to MITRE ATT&CK.
7. Run selected [Atomic Red Team](https://www.atomicredteam.io/) tests **inside the lab only**, after reading what each one changes.
8. Tune one noisy rule and record the alert count before and after.

## Deliverables

- [ ] Architecture diagram
- [ ] Three rules with tests
- [ ] Three triage reports
- [ ] A table of log sources, delay and known gaps
- [ ] Screenshots with private details removed

## Interview talking point

"I ran this activity, expected this log, and found this gap. I fixed it by..."
