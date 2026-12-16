[فارسی](README.fa.md)

# Phonebook (Contact Management System)

A web app for managing personal contacts, built with a three-layer architecture as a Software Engineering Lab course project. The user interface is in Persian (right-to-left).

## Features

- Add, edit and delete contacts (deletion requires confirmation)
- Search by first name, last name or phone number
- Contact list and contact details
- Input validation and duplicate phone number prevention
- Invalid fields are highlighted with a red outline
- Clear form button
- Right-to-left layout with a hamburger menu on mobile

## Tech Stack

| Area         | Tool                      |
| ------------ | ------------------------- |
| Language     | JavaScript                |
| Framework    | Next.js (App Router)      |
| Styling      | Tailwind CSS              |
| Database     | SQLite (`better-sqlite3`) |
| ORM          | Drizzle ORM               |
| Testing      | Vitest                    |

## Requirements

- Node.js 22.12 or later
- npm

## Getting Started

In the project folder:

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>. The `phonebook.db` database file is created automatically on first run.

For a production build:

```bash
npm run build
npm start
```

## Tests

```bash
npm test
```

There are 19 tests in total:

- 12 unit tests cover the `ContactService` business logic using a fake repository, so they do not depend on a real database.
- 7 integration tests cover `OrmContactRepository` against a temporary in-memory SQLite database.

## Project Structure

```
src/
├── app/                  Pages (add, contacts, edit, delete, search)
├── presentation/         Presentation layer
│   ├── components/       Form, card, menu, modal and search
│   ├── actions.js        Server Actions
│   └── container.js      Wires the service to the repository
├── business/             Business logic layer
│   ├── interfaces/       IContactService and IContactRepository
│   ├── models/           Contact
│   ├── services/         ContactService
│   └── validation/       Input validation
└── data/                 Data access layer
    ├── db/               SQLite connection, table creation and schema (Drizzle)
    └── repositories/     OrmContactRepository
tests/                    Unit tests, integration tests and fake repository
public/icons/             Icons
```

## Architecture

- **Presentation** accesses data only through `ContactService`.
- **Business Logic** enforces the rules and receives the repository through its constructor (Dependency Injection).
- **Data Access** is the only layer that talks to the database. It uses Drizzle ORM (with parameterized queries) to access SQLite.

JavaScript has no `interface` construct, so interfaces are implemented as base classes.

## Validation Rules

- First name and phone number are required.
- A phone number has 3 to 15 digits and may start with `+`. Persian digits are accepted.
- Email is optional but must be valid if provided.
- Each contact's primary phone number is unique.
