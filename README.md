# Flash Assessment Prototype

## Overview

This is a lightweight interactive prototype exploring a shorter adaptive placement assessment for multilingual students.

The core idea:

**Can an assessment end early once the learner’s placement band becomes clear, instead of continuing to ask questions purely for precision?**

This prototype was created as part of a product task for Flash Academy, exploring how adaptive assessment might better balance reliability with classroom time.

---

## Problem

Placement assessments are useful, but they can also create friction:

- They take valuable classroom time
- They can feel longer than necessary
- They may optimise for precision beyond what is practically needed
- Teachers often need a fast, good-enough placement rather than a maximally precise score

In this context, the real problem is not just assessment accuracy, but **assessment efficiency**.

---

## Solution

This prototype demonstrates an adaptive assessment experience that:

- asks a short series of language questions
- visualises a confidence band across ability levels
- narrows that band as responses are submitted
- stops early once the learner appears to sit clearly within a single ability band

Instead of forcing the user through every available question, the system ends the assessment once placement confidence is high enough to support a practical recommendation.

---

## Key Features

- Friendly student-facing assessment flow
- FlashAcademy-inspired visual design
- Confidence bar across CEFR bands (A1 → B2)
- Simulated adaptive logic
- Early-stop behaviour after confidence narrows
- Placement result screen with clear outcome
- Lightweight, demo-friendly interaction model

---

## Product Principles

### Optimise for classroom speed  
The assessment should respect lesson time and reduce unnecessary questions.

### Good-enough certainty beats excessive precision  
A practical placement decision is often more valuable than squeezing out marginal extra confidence.

### Make confidence visible  
The UI helps explain why the assessment can stop early, rather than making the logic feel opaque.

### Keep the learner experience friendly  
The prototype is intentionally lightweight, calm, and easy to follow.

---

## Key Product Decisions

- Simulated the adaptive logic rather than implementing a full scoring engine
- Used confidence narrowing as the key visual metaphor
- Focused on clarity of concept over algorithmic realism
- Ended the assessment once confidence sat within a single band
- Designed the prototype to communicate a product idea clearly in a short demo

---

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS

---

## Vercel link

https://flash-assessment-prototype.vercel.app/

---

## How to Run Locally

```bash
npm install
npm run dev