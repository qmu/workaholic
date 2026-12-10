---
title: Incident Response Procedure
slug: incident-response
category: safety
source: https://qmu.co.jp/safety/incident-response
---

# Incident Response Procedure

*The procedures for the discovery, reporting, and response to an incident — the preparations for responding quickly and appropriately when a problem occurs, so that it does not expand or become prolonged.*

This document defines the procedures for the discovery, reporting, and response to an incident.

Before the policy defined here, efforts to prevent incidents before they occur are carried out in accordance with the [Security Control Standards](standard.md). At the same time, by preparing so as to be able to respond quickly and appropriately when a problem does occur, the aim is to prevent the problem from expanding or becoming prolonged in the unlikely event of one.

## Goal (目標)

By preparing so as to be able to respond quickly and appropriately when a problem does occur, the aim is to prevent the problem from expanding or becoming prolonged in the unlikely event of one.

The overall response process follows this sequence:

1. Recognition of the incident source
2. Report to the information security officer
3. Judge whether it constitutes an incident
   - Not applicable: Record the background and reason for non-applicability in Notion and close
   - Applicable: Judge type and severity, decide the response procedure, and assign persons in charge; then execute the response procedure
4. Judge whether the reporting/notification obligation under the revised APPI applies
   - Applicable: Report to the Personal Information Protection Commission; notify the individual
5. Completion of the response procedure

Incidents are classified into types and severity levels to enable a consistent, appropriate response selection.

**Incident types**

Incidents are classified into the following five types. An "incident" is not limited to a direct information security case. Any problem where impact on stakeholders is a concern is actively matched to a type and used to help resolve the problem.

- **A-1. Accident or negligence within the Company** — Negligence or an unforeseen situation on the part of a person in charge at the Company or a partner company falls under this.

  Examples: information leakage due to loss or improper disposal of a physical device; a missent email, or a misconfigured public setting on a shared directory; difficulty carrying out work due to the sudden departure of a person in charge.

- **A-2. Accident or negligence in a service** — Negligence or an unforeseen situation that occurs in a project or system the Company is involved in falls under this.

  Examples: data destruction, loss, or overbilling due to a mistake during operational work; erroneous data transmission or disclosure due to a defect; erroneous settlement or reward calculation due to unintended program behavior.

- **B-1. Breach against the Company** — A case with clear malicious intent directed at a person in charge at the Company or a partner company falls under this.

  Examples: execution of malicious software on a device; damage from unauthorized access to a service used for work; internal wrongdoing or unauthorized information disclosure by a Company employee.

- **B-2. Breach against a service** — A case with clear malicious intent directed at a project or system the Company is involved in falls under this.

  Examples: information leakage accompanying web scanning or unauthorized access; ransomware damage in part of the system's database; an integrity or availability breach (tampering, destruction, DDoS attack, etc.).

- **C-1. Other** — This type is selected for a case that is difficult to classify into the above.

  Examples: unfair reputational damage on SNS; a client's violation of law.

**Severity levels**

Incidents are classified into the following five severity levels. If, in the course of the investigation, facts come to light that call for greatly revising the understanding of the situation, the severity judgment may be revised.

- **Lv1. Not yet materialized** — A case in which no actual damage has occurred, or which is judged with high probability not to have occurred.

  Examples: accidentally sent an email intended for a client to an internal address; noticed before deployment that a release would go out in a state where debug information is displayed; received a targeted attack email but recognized it as spam; detected web scanning, but there was no problematic response to the requests that slipped past the WAF; left information of low confidentiality unerased on a whiteboard in a shared space.

- **Lv2. Minor** — A case in which actual damage has occurred but the impact on stakeholders is small.

  Examples: lost a laptop, but appropriate measures were in place, so information leakage is hard to imagine; updated or deleted the wrong data when modifying data by directly executing SQL, but recovery was possible; opened a link in a phishing email, mistaking it for a message from a business partner; found that some URLs were returning 2xx responses to a web scanning attack; found a reputation-damaging post on Twitter, but the content could not be called markedly unjust.

- **Lv3. Moderate** — A case in which actual damage has occurred with direct financial disadvantage or a legal violation, or in which an attack was partially successful.

  Examples: forgot to stop a VM spun up temporarily to solve a problem more than a year ago, incurring hundreds of thousands of yen or more in unnecessary cost; found that around 20 users were being overbilled, or having their rewards under-calculated; received a notification of a successful login with no recollection of it, but MFA prevented a complete login; data that would cause XSS was stored, but escaping at display time worked and no actual damage occurred; a measure carried out after being told it was appropriate under law and social norms turned out to have a problem.

- **Lv4. Severe I** — A case that significantly harms the interests of stakeholders, or in which an attack fully succeeded with broad impact.

  Examples: confidential information in a Google Workspace shared directory was exposed for more than a year in a state where anyone who knew the URL could view it; due to an implementation flaw, personal information could be viewed without authorization, and there was actual evidence of it; a device's data became unusable due to ransomware, but the files were cloud-synced and could be recovered; data destruction occurred due to SQL injection; work became difficult due to a natural disaster.

- **Lv5. Severe II** — A case that causes serious harm to stakeholders and for which social accountability should be pursued.

  Examples: published data containing personal information in a public GitHub repository; data loss coincided with an inadequate backup, making the service unrecoverable; user information of a web service the Company is involved in was leaked to a data broker through internal wrongdoing; a private subnet was intruded via a backdoor, and hundreds of thousands of records of personal information were illicitly acquired; a Company employee was involved in a crime outside of work, as either perpetrator or victim.

## Responsibility (責務)

The information security officer who receives a report makes judgments in the following order.

1. Interview for details and judge whether the reported content constitutes an incident.
   - If it is judged not to constitute an incident, record the reason, register it in Notion's incident DB, and close.
2. Judge the type and severity of the case, decide the response procedure, and assign persons in charge.
3. Judge whether the case falls under the [reporting/notification obligation](https://www.ppc.go.jp/news/kaiseihou_feature/roueitouhoukoku_gimuka/) of the revised Act on the Protection of Personal Information.
   - If it is judged to apply, use the leakage report form, referring to the [Resources on responding to leakage, etc.](https://www.ppc.go.jp/personalinfo/legal/leakAction/)

> [NOTE] The information security officer watches the following training video to prepare for incidents. On cases of leakage, etc., of personal data and the response when one occurs: https://www.gov-online.go.jp/prg/prg24040.html

Referring to the table below, the information security officer selects and proceeds with the appropriate incident response flow.

| | A-1 Accident/negligence within the Company | A-2 Accident/negligence in a service | B-1 Breach against the Company | B-2 Breach against a service | C-1 Other |
|---|---|---|---|---|---|
| **Lv1 Not yet materialized** | Record response or Preventive response | Record response or Preventive response | Record response or Preventive response | Record response or Preventive response | Record response or Preventive response |
| **Lv2 Minor** | Preventive response | Record response or Preventive response | Preventive response | Preventive response or Remediation response | Record response or Preventive response |
| **Lv3 Moderate** | Remediation response | Remediation response or Disclosure response | Remediation response | Remediation response or Disclosure response | Preventive response or Remediation response |
| **Lv4 Severe I** | Remediation response or Disclosure response | Remediation response or Disclosure response | Disclosure response | Disclosure response | Remediation response or Disclosure response |
| **Lv5 Severe II** | Disclosure response | Disclosure response | External assistance request | External assistance request | Disclosure response or External assistance request |

This table assigns a response flow to each combination of case type and severity, but this assignment is a guideline; the flow judged appropriate to the nature of the individual problem may be selected.

Where strictness is emphasized, the finer the granularity the more precise the classification and response criteria that can be set, but priority is given to ease of judgment during the initial response, so the number of classification options is kept from growing too large.

## Practices (実践)

**Incident reporting**

Response is carried out in accordance with the [Incident Reporting Procedure](incident-report.md).

**Executing the response flow**

Response to an incident is carried out by selecting the appropriate one from the following five flows and following its procedure.

### Flow 1. Record response

The record response flow is selected for relatively minor problems. However, because an incident record is used for trend analysis, for resolving the problem if it recurs, and as a lesson learned, recording is an activity carried out in common across all flows.

An incident record is written in the following order. Take care that it is written clearly and accurately, concisely and comprehensively.

1. The content and degree of the disadvantage
2. The subject and period of the disadvantage
3. The root cause and the status of addressing that cause
4. Analysis and assessment

When recording, also pay attention to security and privacy. The same attention should be paid even when the storage or sharing destination is a private environment.

> [NOTE] Screenshots in particular seem often to be captured in a way that inappropriately exposes confidential information or personal information, and then shared without anyone noticing. So that judging whether masking is needed becomes habitual, it is desirable that attention be raised mutually in ordinary times, not only when an incident occurs.

### Flow 2. Preventive response

The preventive response flow is an effort to prevent, before it occurs, a similar or more serious problem that may arise in the future. This flow is selected when a danger has been perceived or a problem recognized, but there is no longer any damage to address.

As a result of root cause analysis, it is not uncommon for a preventive measure to be decided that takes time to implement and verify. In this case, once the implementation and verification of the preventive measure are sufficiently planned, it becomes possible to declare the incident itself resolved.

### Flow 3. Remediation response

In the remediation response flow, the first priority is resolving the ongoing crisis or disadvantageous state, giving precedence to keeping the problem from worsening or expanding any further. Where the severity is high, reporting to and consulting with the owner (the client or the Company's business division) is done at the same time.

Once the threat of the problem worsening or expanding has been removed, investigate the period, scale, and content of the disadvantage and confirm the damage. At this point, where restoration, recovery, and damage mitigation are possible they are carried out, but sufficient care needs to be taken not to cause secondary damage by responding in haste.

Where irrecoverable damage ultimately remains, consult with the client about the policy for compensation of that damage. Where the party responsible for compensation is the Company and the Company agrees, confirm whether compensation is possible within the coverage of the insurance held.

In parallel with these responses, apologize and explain to the affected parties. As soon as the series of remediation responses is complete, move on to record response and preventive response.

> [NOTE] As a matter of the parties' state of mind, the more serious the problem, the more one tends to hesitate and delay reporting to the client, or to pretend not to have noticed extensive damage and under-report it. A party carrying out remediation should clearly understand that no penalty is imposed on any single individual, and strive to make the damage clear fairly and neutrally.

### Flow 4. Disclosure response

The disclosure response flow carries out external disclosure in parallel with the remediation response flow.

The following are candidates for the disclosure destination; the timing and content of the announcement are decided in consultation with the owner (the client or the Company's business division).

- The announcement feature of the service in question
- The announcement feature of the corporate site
- A press release distribution service
- A [report of vulnerability-related information](https://www.ipa.go.jp/security/todokede/vuln/uketsuke.html) to the IPA

> [NOTE] Where disclosure activity is carried out first and direct explanation or contact to each individual is omitted or deferred, sufficient care needs to be taken as to whether that is appropriate. Except in cases such as hazard avoidance that takes precedence over good faith, usually

The disclosure content is written in the following order, so that each is concisely understood.

1. The content and degree of the disadvantage
2. The subjects of the disadvantage and the period
3. The current situation and background
4. The response going forward

> [NOTE] Care needs to be taken in referring to unconfirmed causes or scope of damage. At a stage where the full picture is unclear, both leading people to wrongly judge that they are not affected (or only slightly), and conversely stoking anxiety and inducing unnecessary action, should be avoided.
>
> As a guide, aim to "avoid speculation and actively mention possibilities."
> - Example of speculation: perhaps the X problem is occurring
> - Example of a possibility: up to X people, at worst, may be affected by the X problem

### Flow 5. External assistance request

The external assistance request flow is selected when internal resources and knowledge alone are insufficient for incident response. It is considered for highly specialized problems, or problems that require objectivity in the response process.

The following are candidates for requesting assistance.

- [Cyber incident emergency response companies](https://www.jnsa.org/emergency_response/)
- Forensic investigation firms
- Public institutions such as the police

After securing cooperation, proceed in accordance with the disclosure response flow, unless the cooperating party gives specific instructions or proposals.

> [NOTE] As preparation for taking the best available means under the worst circumstances, it is desirable that the following be carried out in ordinary times.
> - Considering more concrete criteria and scenarios for deciding to request assistance
> - Consulting with and obtaining estimates from candidate assistance providers
> - Training such as scenario-based drills and surprise drills

**After completing the response flow**

After completing each response flow, declare the incident resolved to stakeholders. At this point, declare resolution only after sufficiently confirming that the following are complete or planned.

- Conducting and recording a post-mortem
- Planning re-occurrence prevention measures and setting a date for the effectiveness-confirmation test
- Preparing, submitting, and disclosing a report document for stakeholders
- Handling compensation claims and applying for insurance coverage
- Considering whether this standard and the basic web service development policy need revision
