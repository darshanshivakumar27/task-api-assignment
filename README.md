# Task API Assignment

## Overview
This project is a backend task management API built using Node.js and Express. The assignment involved analyzing an untested codebase, identifying bugs, fixing them, and adding test coverage.

---

## Bugs Identified & Fixed

1. Incorrect status values (`todo`, `done` → `pending`, `completed`)
2. Wrong filtering logic using `.includes()` instead of exact match
3. Pagination bug (`page * limit` instead of `(page - 1) * limit`)
4. Stats calculation mismatch
5. Unexpected priority modification during task completion

---

## Tests Added

- Create task
- Get all tasks
- Find by ID
- Complete task
- Delete task
- Edge case (invalid ID)

---

## Improvements (If more time)

- Add integration tests for API endpoints  
- Add database instead of in-memory storage  
- Improve validation and error handling  

---

## Observations

The codebase had inconsistent status naming, which could break API consumers and lead to incorrect behavior.

---

## Questions Before Production

- Should we use a database instead of in-memory storage?
- What validation rules are required?
- Are there performance or scaling requirements?
