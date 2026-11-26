# Simple Notes Management System (Assignment 14)

TypeScript OOP implementation of **Assignment 14** with **Node.js**, **MongoDB**, **VS Code MongoDB Playground**, and **UML Class Diagram**.

## Project Structure

- `src/models/User.ts` — Base class `User` with access modifiers (`public`, `private`, `protected`), age validation (`18..60`), `displayInfo()`, and Aggregation with `NoteBook`.
- `src/models/Admin.ts` — `Admin` class inheriting from `User` with `manageNote()` and overridden `displayInfo()`.
- `src/models/Note.ts` — `Note` class with `preview()` and Association to `User` (`author` & `userId`).
- `src/models/NoteBook.ts` — `NoteBook` class with Composition over `Note` (`addNote()`, `removeNote()`, `getNotes()`).
- `src/models/Storage.ts` — Generic `Storage<T>` class (`addItem()`, `removeItem()`, `getAllItems()`, `findItem()`).
- `src/db/mongo.ts` — MongoDB persistence layer (`notes_management_db`).
- `src/index.ts` — Main entry point demonstrating all OOP concepts and persisting to MongoDB.
- `UML_CLASS_DIAGRAM.md` — Part B UML Class Diagram and relationship breakdown.
- `playground.mongodb.js` — MongoDB for VS Code Playground script.

## Getting Started

1. Ensure MongoDB is running locally on `mongodb://127.0.0.1:27017` (or configure `.env` from `.env.example`).
2. Install dependencies & run:
   ```bash
   npm install
   npm run build
   npm start
   ```
3. In **VS Code**, open the **MongoDB** sidebar (from `mongodb.mongodb-vscode`), connect to `mongodb://127.0.0.1:27017`, and run `playground.mongodb.js` to inspect `notes_management_db`.
