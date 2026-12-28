# Lesson 3: Linux and Windows

**Level:** Beginner | **Goal:** Move around both systems and find the evidence they keep.

## Linux permissions

```mermaid
flowchart LR
    P["-rwxr-x---"] --> O["rwx: owner can read, write, execute"]
    P --> G["r-x: group can read, execute"]
    P --> E["---: everyone else has no access"]
```

Read is 4, write is 2 and execute is 1. Add them up: `rwx` = 7, `r-x` = 5, `---` = 0, so this file is `750`.

## Linux commands to learn first

| Task | Command |
|---|---|
| Where am I, what is here | `pwd`, `ls -la` |
| Read and search files | `less file`, `grep "Failed" file` |
| Change permissions | `chmod 640 file` |
| Running processes | `ps aux` |
| Listening ports | `ss -tulpn` |
| My sudo rights | `sudo -l` |
| Service logs | `journalctl -u ssh` |

Important places: `/etc/passwd` (accounts), `/etc/shadow` (password hashes), `/var/log` (logs), and cron folders (scheduled tasks, which attackers can use to stay on a system).

## Windows essentials

- **Active Directory (AD):** central management of users, computers and permissions. The **domain controller** runs it, which makes it a top target.
- **Kerberos:** the main login protocol in AD. It uses tickets instead of sending your password to every service.
- **Registry:** the settings database. Attackers may add startup entries to it.
- **PowerShell:** useful for administrators, and also for attackers.

```mermaid
flowchart LR
    U[User] -->|1. Prove identity| K[Domain controller]
    K -->|2. Ticket| U
    U -->|3. Show ticket| F[File server]
    F -->|4. Access if permitted| U
```

## Windows event IDs to memorise

| Event ID | Meaning |
|---|---|
| 4624 | Successful login |
| 4625 | Failed login |
| 4672 | Special privileges assigned to a new login |
| 4688 | New process created |
| 4720 | User account created |
| 1102 | Security audit log cleared |

## Hands-on

Complete [OverTheWire Bandit](https://overthewire.org/wargames/bandit/) levels 0 to 10. Keep notes on every command you learn.

## Check yourself

1. What does `chmod 640` allow?
2. You see 200 events with ID 4625, then one 4624 for the same user. What might have happened?

<details><summary>Show answers</summary>

1. The owner can read and write, the group can read, and others have no access.
2. A password-guessing attack may have succeeded. Check the source IP, the time pattern and what the account did next.

</details>

**Next:** [Lesson 4: Python and SQL for security](04-python-and-sql.md)
