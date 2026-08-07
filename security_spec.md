# Security Specification

## Data Invariants
- Students can only be accessed by authenticated teachers.
- Teachers can only be accessed by authenticated teachers.
- Occurrences can only be created by teachers and accessed by authenticated users.

## Dirty Dozen Payloads
1. Student creation without `cpf`.
2. Student update of `registrationNumber` to a massive string.
3. Student access as unauthenticated user.
4. Student write as unauthenticated user.
5. Teacher access as unauthenticated user.
6. Occurrence creation as unauthenticated user.
7. Occurrence update as unauthenticated user.
8. Student creation with empty `fullName`.
9. Teacher creation without `email`.
10. Occurrence creation without `teacherId`.
11. Occurrence update of `type` to massive string.
12. Access to `/settings` as unauthenticated user.

## Test Runner
(I will assume a test file is created and all tests fail initially.)
