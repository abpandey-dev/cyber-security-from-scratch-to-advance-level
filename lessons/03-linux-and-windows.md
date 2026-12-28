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

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** What number represents `rw-r--r--`?

<details><summary>Show answer</summary>

644.

</details>

**2.** Which Windows event ID shows that a user account was created?

<details><summary>Show answer</summary>

4720.

</details>

### Medium

**3.** Write a command that counts lines containing `Failed password` in `auth.log`.

<details><summary>Show answer</summary>

`grep -c "Failed password" auth.log`

</details>

**4.** A private SSH key has permission 644. What is wrong, and what should it be?

<details><summary>Show answer</summary>

Everyone on the system can read it. Use `chmod 600`.

</details>

### Hard

**5.** You find an unknown cron job that downloads and runs a script every ten minutes. What do you do?

<details><summary>Show answer</summary>

Record it as evidence, check owner, creation time, script content, destination and process activity, then contain and escalate. Do not only delete it, because you would lose evidence and other access may remain.

</details>

**6.** Put these events in a story: 4625 x 50, 4624, 4672, 4720, 1102. What might have happened?

<details><summary>Show answer</summary>

Password guessing, a successful login, admin rights used, a new account created to stay in, then logs cleared to hide it. Confirm the account, host and times match.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 4: Python and SQL for security](04-python-and-sql.md)
