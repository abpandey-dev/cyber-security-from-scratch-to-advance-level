# Lesson 24: People, Physical Security and Ethics

**Level:** Beginner to intermediate | **Goal:** Understand who attacks, how people are tricked, and how a professional behaves.

**Study after:** Lesson 7

## Who are the attackers?

| Actor | Usual motive | Skill and resources |
|---|---|---|
| Unskilled attacker | Curiosity, attention | Low; uses ready-made tools |
| Hacktivist | Political or social cause | Varies |
| Organised crime | Money | High |
| Nation-state | Spying, disruption | Very high |
| Insider | Revenge, money, or a simple mistake | Already has access |

**Shadow IT** is technology that staff use without approval. The person usually means no harm, but the company cannot protect what it cannot see.

## Social engineering

| Technique | Example |
|---|---|
| Pretexting | "I am from IT and need your code" |
| Vishing / smishing | Fake phone call / fake text message |
| Watering hole | Infecting a website that the target often visits |
| Typosquatting | Registering `examp1e.com` to look like `example.com` |
| Tailgating | Following an employee through a secure door |
| Deepfake | AI-made voice or video of a manager |

```mermaid
flowchart TD
    M[Unexpected request] --> Q{Money, passwords, codes or urgency?}
    Q -->|Yes| S[Stop] --> V[Verify using a contact you already trust] --> R[Report it]
    Q -->|No| N[Continue with normal care]
```

Never verify with the phone number or link in the message itself.

## An awareness programme that works

- Short training that fits each role, repeated through the year
- An easy way to report, with thanks for reporting
- Measure the **reporting rate and speed**, not only who clicked
- No public shaming, because it teaches people to hide mistakes

## Physical security

Someone who can touch a device can often bypass software protection.

| Layer | Controls | Type |
|---|---|---|
| Outside | Fence, lights, bollards | Deter, delay |
| Entrance | Guard, badge, access control vestibule | Prevent |
| Inside | Cameras, motion sensors | Detect |
| Server room | Locked racks, visitor log, fire suppression | Prevent, protect |

An **access control vestibule** is a small space with two doors. The second opens only after the first closes, which helps stop tailgating. For safety, exits must still let people out in an emergency.

## Control types

| Type | Example |
|---|---|
| Preventive | Locked door, MFA |
| Deterrent | Warning sign |
| Detective | Camera, log alert |
| Corrective | Restore from backup |
| Compensating | Isolate a server that cannot be patched |
| Directive | A policy that tells staff what to do |

## Professional ethics

1. Get permission before you test.
2. Look at only the data you need, and keep it private.
3. Report the truth, including your own mistakes.
4. Use **responsible disclosure**: tell the owner privately and allow time for a fix.
5. Stop and ask when a request seems illegal or harmful.

## Hands-on

Collect three phishing emails from your spam folder. **Do not click anything.** For each, note the real sender domain, the emotion it uses and the action it wants.

## Check yourself

1. Your "CEO" calls and asks for an urgent secret payment. The voice sounds right. What do you do?
2. You find a security bug on a website by accident. What should you do?

<details><summary>Show answers</summary>

1. Stop and call back on a known number, follow the normal approval process, and report it. A voice can be faked.
2. Stop testing, do not access more data, and report it privately through the site's security contact or disclosure programme.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** What is tailgating?

<details><summary>Show answer</summary>

Following an authorised person through a secure entrance.

</details>

**2.** Is a camera mainly a preventive or a detective control?

<details><summary>Show answer</summary>

Detective. A visible camera can also deter.

</details>

### Medium

**3.** Match the likely actor: (a) wants a ransom, (b) spies on a government, (c) leaks files to protest.

<details><summary>Show answer</summary>

(a) organised crime, (b) nation-state, (c) hacktivist.

</details>

**4.** A team stores client files in an unapproved cloud app because the official tool is slow. What do you do?

<details><summary>Show answer</summary>

Learn what they need, secure or move the data, offer a suitable approved tool, and avoid blame so that people keep telling you.

</details>

### Hard

**5.** After training, clicks fell from 20% to 8%, but reports also fell from 30% to 5%. Is this success?

<details><summary>Show answer</summary>

Not clearly. Fewer reports means slower warning. The test emails may also differ in difficulty. Make reporting easier and measure again.

</details>

**6.** Design physical protection for a small server room in four layers.

<details><summary>Show answer</summary>

Example: building badge, reception and visitor log, locked room with camera, locked rack. Add fire and temperature protection and review who has access.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 25: Threat intelligence, OSINT and malware analysis](25-threat-intel-osint-malware.md)
