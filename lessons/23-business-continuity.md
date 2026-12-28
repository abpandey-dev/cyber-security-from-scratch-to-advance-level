# Lesson 23: Business Continuity and Disaster Recovery

**Level:** Intermediate | **Goal:** Keep important services running and recover them in the right order.

**Study after:** Lesson 13

## Three plans, three jobs

| Plan | Question it answers |
|---|---|
| **Incident response** | How do we stop and investigate the problem? |
| **Business continuity (BC)** | How does the business keep working during it? |
| **Disaster recovery (DR)** | How do we restore technology and data? |

## Start with business impact analysis (BIA)

A BIA finds the important processes, what they depend on, and how long they can stop.

```mermaid
flowchart LR
    B[Last good backup] -->|RPO: data you may lose| X[Failure]
    X -->|RTO: target time to restore| R[Service restored]
```

| Term | Meaning | Example |
|---|---|---|
| **RPO** | Maximum acceptable data loss, measured in time | 15 minutes |
| **RTO** | Target time to restore the service | 2 hours |
| **MTD** | Longest time the business can survive without it | 8 hours |
| **MTBF** | Average time between failures | 1,000 hours |

RTO must be shorter than MTD. A daily backup cannot meet a 15-minute RPO.

## Backups

| Type | What it copies | To restore, you need |
|---|---|---|
| Full | Everything | The full backup |
| Differential | Changes since the last **full** backup | Full + latest differential |
| Incremental | Changes since the last backup of **any** type | Full + every incremental after it |

**3-2-1-1-0** is a useful rule: 3 copies, on 2 types of storage, with 1 off-site, 1 offline or unchangeable, and 0 errors after a restore test.

**Replication is not a backup.** It can copy a deletion or encrypted files to the second site immediately.

## Recovery sites

| Site | Ready? | Speed | Cost |
|---|---|---|---|
| Hot | Equipment and current data ready | Fastest | Highest |
| Warm | Some equipment, data needs updating | Medium | Medium |
| Cold | Space and power only | Slowest | Lowest |

## Test the plan

```mermaid
flowchart LR
    T[Tabletop: discuss it] --> S[Simulation: act it out] --> P[Parallel: run the recovery site beside the live one] --> F[Full failover: switch for real]
```

Each step gives more proof and carries more risk. An untested backup is only a hope.

## Recovering from ransomware

1. Confirm the attacker is removed.
2. Restore identity systems, network and security tools first, because other services depend on them.
3. Choose a backup from before the compromise and scan it.
4. Restore services in the order set by the BIA.
5. Watch closely for the attacker returning.

## Hands-on

Create a folder with test files, back it up, delete the originals and restore them. Time it and compare file hashes. You have now measured a real recovery time and proved integrity.

## Check yourself

1. The database is backed up at midnight and fails at 6 p.m. How much data could be lost?
2. A full backup runs on Sunday and incrementals run daily. The system fails on Wednesday after that day's backup. What do you need to restore?

<details><summary>Show answers</summary>

1. Up to 18 hours.
2. Sunday's full backup, then the Monday, Tuesday and Wednesday incrementals, in order.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** Which one describes acceptable data loss: RPO or RTO?

<details><summary>Show answer</summary>

RPO.

</details>

**2.** Which recovery site is fastest and most expensive?

<details><summary>Show answer</summary>

A hot site.

</details>

### Medium

**3.** The RPO is 1 hour, and backups run every 6 hours. Is that enough?

<details><summary>Show answer</summary>

No. Up to 6 hours of data could be lost. Back up or replicate more often.

</details>

**4.** Full backup on Sunday, differential every day. The system fails on Thursday after that day's backup. What do you restore?

<details><summary>Show answer</summary>

Sunday's full backup and Thursday's differential.

</details>

### Hard

**5.** A company replicates its database to a second site and has no backups. A bad script deletes a table. What happens?

<details><summary>Show answer</summary>

The deletion may be copied to the second site. They need backups or point-in-time recovery that keeps older versions.

</details>

**6.** Put these in a recovery order and explain: company blog, login system, payments, network.

<details><summary>Show answer</summary>

Usually network, login, payments, blog. Payments depend on the first two, and the blog is least urgent. Confirm with the BIA.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 24: People, physical security and ethics](24-people-physical-and-ethics.md)
