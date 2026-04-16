# Untested API Assignment

## Overview
This project is a backend task management API built using Node.js and Express. The assignment involved analyzing existing code, identifying bugs, fixing issues, writing tests, and implementing missing features.

---

## Bug Fixes

1. Fixed incorrect status values (`todo`, `done` → `pending`, `completed`)
2. Corrected filtering logic (used exact match instead of includes)
3. Fixed pagination offset calculation
4. Updated stats calculation to match correct status values
5. Removed unintended priority change on task completion

---

## Features Implemented

- Task creation
- Task update
- Task deletion
- Mark task as completed
- Pagination and filtering
- (Optional) Assign task endpoint

---

## Testing

Implemented unit tests using Jest:
- Create task
- Get all tasks
- Find task by ID
- Complete task
- Delete task
- Edge case handling

---

## Improvements (If more time)

- Add integration tests
- Add database instead of in-memory storage
- Improve validation and error handling

---

## Observations

There were inconsistencies in status values across the codebase which could cause API issues.

---

## Questions

- Should tasks be stored in a database?
- What validation rules are required?
- Are there scaling requirements?
