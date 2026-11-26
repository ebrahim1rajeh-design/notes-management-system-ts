import { User } from "./models/User";
import { Admin } from "./models/Admin";
import { NoteBook } from "./models/NoteBook";
import { Note } from "./models/Note";
import { Storage } from "./models/Storage";
import { MongoDatabase } from "./db/mongo";

async function main(): Promise<void> {
  console.log("=== Assignment 14: Simple Notes Management System ===\n");

  // 1. Base Class: User (with age validation 18..60 & access modifiers)
  const user1 = new User(1, "Ebrahim Rajeh", "ebrahim@example.com", "Secret@123", "01012345678", 24);
  user1.displayInfo();

  try {
    new User(99, "Too Young", "young@example.com", "pass", "01000000000", 15);
  } catch (err) {
    console.log(`Age validation caught expected error: ${(err as Error).message}`);
  }

  // 2. Inheritance: Admin extends User
  const admin = new Admin(2, "Sara Admin", "sara.admin@example.com", "Admin@123", "01198765432", 30);
  admin.displayInfo();

  // 3. & 4. Composition: NoteBook creates and owns Notes
  const workNotebook = new NoteBook(101, "Work Notes");
  const personalNotebook = new NoteBook(102, "Personal Notes");

  // 6. Association: Each Note references its author (User) and userId
  const note1 = workNotebook.addNote(
    1001,
    "TypeScript OOP",
    "Understanding encapsulation, inheritance, composition, aggregation, association, and generics in TypeScript.",
    user1
  );
  const note2 = workNotebook.addNote(
    1002,
    "MongoDB Setup",
    "Connect Node.js with MongoDB and inspect collections inside VS Code using the MongoDB extension.",
    user1
  );
  const note3 = personalNotebook.addNote(
    1003,
    "Weekend Plan",
    "Finish Assignment 14, draw UML class diagram, and push everything to GitHub.",
    user1
  );

  console.log(`\nNote #${note1.id} preview: "${note1.preview()}" (Author: ${note1.author.name}, userId: ${note1.userId})`);

  // 5. Aggregation: User owns multiple NoteBooks (notebooks can exist independently)
  user1.addNotebook(workNotebook);
  user1.addNotebook(personalNotebook);
  console.log(`\n${user1.name} owns ${user1.getNotebooks().length} notebooks.`);

  // Admin managing notes in a user's notebook
  admin.manageNote(workNotebook, "update", 1002, {
    title: "MongoDB + VS Code Setup",
  });
  admin.manageNote(personalNotebook, "delete", 1003);

  // 7. Generics: Storage<T> storing different types
  const userStorage = new Storage<User>();
  userStorage.addItem(user1);
  userStorage.addItem(admin);

  const notebookStorage = new Storage<NoteBook>();
  notebookStorage.addItem(workNotebook);
  notebookStorage.addItem(personalNotebook);

  const noteStorage = new Storage<Note>();
  noteStorage.addItem(note1);
  noteStorage.addItem(note2);

  const tagStorage = new Storage<string>();
  tagStorage.addItem("typescript");
  tagStorage.addItem("mongodb");
  tagStorage.removeItem((tag) => tag === "mongodb");

  console.log("\n=== Generic Storage Summary ===");
  console.log(`Users in Storage<User>: ${userStorage.count()}`);
  console.log(`NoteBooks in Storage<NoteBook>: ${notebookStorage.count()}`);
  console.log(`Notes in Storage<Note>: ${noteStorage.count()}`);
  console.log(`Tags in Storage<string>: ${JSON.stringify(tagStorage.getAllItems())}`);

  // Persist to MongoDB
  console.log("\n=== Persisting Data to MongoDB ===");
  const db = new MongoDatabase();
  try {
    await db.connect();
    for (const u of userStorage.getAllItems()) {
      await db.saveUser(u);
    }
    for (const nb of user1.getNotebooks()) {
      await db.saveNotebookWithNotes(nb, user1.id);
    }

    const summary = await db.getDatabaseSummary();
    console.log(`MongoDB users count: ${summary.users.length}`);
    console.log(`MongoDB notebooks count: ${summary.notebooks.length}`);
    console.log(`MongoDB notes count: ${summary.notes.length}`);
  } finally {
    await db.disconnect();
  }
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
