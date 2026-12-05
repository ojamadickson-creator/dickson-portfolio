---
title: A knowledge base that works on a live call
code: OPS-01
track: it
order: 5
summary: Three pages of platform notes and one page of troubleshooting notes, cut to a four-page guide with qualifying questions, a visible pass condition and an escalation line a new starter can follow.
brief: A support desk needed one guide a new starter could follow during a live call, without stopping to ask a colleague.
stack: [Microsoft Word, python-docx, PDF, Structured documentation]
kind: Work sample
evidence:
  src: /evidence/kb.webp
  alt: Diagram of the four-part page structure used in the guide, running ask first, fix in order, pass on a visible check, escalate only if the fault is still in the platform.
  caption: "One page per fault, in the same order every time. The order is the point: the questions come before the steps."
jobFit:
  - Writing KB articles and runbooks that a first-liner can follow without asking
  - Designing escalation rules, including the cases where you should not escalate
  - Cutting a document down to the decisions, not the explanations
outcome: Fifteen pages cut to four, and the structure held in two defence interviews.
---

## The request

A support desk was taking calls from candidates who could not start a test: no microphone, a camera that would not work, an ID that would not read, a screen that would not share. The written material was a three-page knowledge base and a single page of troubleshooting notes, both written as working notes rather than instructions.

The brief was one guide that a new employee could use on a live call without guidance. That last part is the constraint that shaped everything: not "a complete reference", but "a person under pressure can follow this without asking".

## What the guide does

- **Opens with four questions asked on every call,** before a single step is given. What have you already tried, which browser and operating system, did the device check pass earlier today, is the extension installed. Each answer removes work from every page that follows.
- **Gives each fault its own page, in the same order:** symptoms, causes, what to ask first, the numbered fix, the pass condition, and when to escalate.
- **Ends with a recovery sequence** for when the steps fail, and a **one-page card** of every permission path for Windows, macOS and both browsers.
- **Sets the scope in one line,** because most of the arguments on these calls were about it: the desk supports the platform and the settings around it, not the hardware.

## The cut

My first build was fifteen pages. It was complete, and it was not usable. A person on a call does not need every cause; they need a decision.

What came out: the explanation of why each setting exists, the catalogue of causes that all lead to the same step, the same instruction repeated on four pages, and the history of the document. What stayed: the question that decides which step you run, the order of the steps, the pass condition, and the escalation line.

The final version is four pages. The cut is the work.

## The decisions I would defend

**Questions before steps.** The most common failure on this desk was a step that had been done, but done to the wrong place: permission granted in the browser while the operating system still blocked it. Asking first is what catches that, and it is the reason the guide leads with questions rather than the fault list.

**A pass condition you can see.** Every fault ends with something observable, such as the input meter moving or the diagnostic showing a green tick. Not "it seems fine now". A fix you cannot verify is a hope, and the next call is the same call.

**Escalate only if the fault is still in the platform.** A dead camera or a damaged microphone is not a platform fault, and it does not belong in the platform queue. Writing that down stops the wrong escalations and sends the candidate to the right place first.

**One exception, in a fixed order.** There is a permitted path for an ID that will never read, with a set order of steps and a record requirement, and no room to invent a fifth. Support documents fail at the edges, not in the middle, and an unwritten exception becomes a different exception on every shift.

## What I would add next

Screenshots of each permission screen, which would shorten every path in the guide. Response times for each queue, once the desk agrees them. A section for tablets, which the current version does not cover.

## Note

This write-up is sanitised. It describes the structure, the decisions and the cut, but reproduces no client document, no client name and no proprietary procedure.
