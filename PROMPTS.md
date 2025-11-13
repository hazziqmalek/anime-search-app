# 🤖 PROMPTS.md — AI Usage Documentation

## Overview

I used **ChatGPT (GPT-5)** to assist in developing this project.  
The AI tool helped with code structure, styling suggestions, and solving TypeScript/React integration issues.

## Prompts & AI Assistance Summary

### 1. Project Setup
**Prompt:**  
> “Help me set up a React + TypeScript + Tailwind project for an anime search app using the Jikan API.”

**AI Output:**  
Generated the initial project structure, dependencies, and explained folder organization.

---

### 2. Search Page & API Integration
**Prompt:**  
> “Write a component that searches anime titles using the Jikan API and shows the results with images.”

**AI Output:**  
Provided `HomePage.tsx` code and explained how to fetch and render anime data with loading states.

---

### 3. Styling & UI Theme
**Prompt:**  
> “Make it look similar to Crunchyroll but with dark-blue color tones.”

**AI Output:**  
Suggested Tailwind color combinations and layout design inspired by Crunchyroll’s anime detail page.

---

### 4. Bug Fixing
**Prompt:**  
> “TypeScript error: Argument of type '{ query: string; genre: number | null; }' is not assignable to parameter of type 'string'.”

**AI Output:**  
Explained that the `searchAnime` function only expected a string and guided how to fix by adjusting arguments.

---

### 5. Deployment Help
**Prompt:**  
> “Help me upload my project to GitHub and deploy to Vercel.”

**AI Output:**  
Provided step-by-step GitHub and Vercel deployment guide, plus how to prepare a professional README.

---

### AI Collaboration Reflection

AI was used as a **development assistant** for:
- Learning best practices  
- Structuring clean React components  
- Troubleshooting errors faster  

All final decisions, edits, and commits were manually reviewed and applied by the developer (me).
