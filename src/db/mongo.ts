import { MongoClient, Db, Collection } from "mongodb";
import dotenv from "dotenv";
import { User, UserDocument } from "../models/User";
import { NoteBook, NoteBookDocument } from "../models/NoteBook";
import { NoteDocument } from "../models/Note";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.MONGODB_DB_NAME || "notes_management_db";

export class MongoDatabase {
  private client: MongoClient;
  private db: Db | null = null;

  constructor(uri: string = MONGODB_URI, private readonly dbName: string = DB_NAME) {
    this.client = new MongoClient(uri);
  }

  public async connect(): Promise<Db> {
    if (!this.db) {
      await this.client.connect();
      this.db = this.client.db(this.dbName);
      console.log(`Connected to MongoDB database: "${this.dbName}"`);
    }
    return this.db;
  }

  public async disconnect(): Promise<void> {
    await this.client.close();
    this.db = null;
    console.log("Disconnected from MongoDB.");
  }

  private getCollection<T extends object>(name: string): Collection<T> {
    if (!this.db) {
      throw new Error("Database not connected. Call connect() first.");
    }
    return this.db.collection<T>(name);
  }

  public async saveUser(user: User): Promise<void> {
    const users = this.getCollection<UserDocument>("users");
    const doc = user.toDocument();
    await users.updateOne(
      { userId: doc.userId },
      { $set: doc },
      { upsert: true }
    );
  }

  public async saveNotebookWithNotes(notebook: NoteBook, ownerId: number): Promise<void> {
    const notebooks = this.getCollection<NoteBookDocument>("notebooks");
    const notes = this.getCollection<NoteDocument>("notes");

    const nbDoc = notebook.toDocument(ownerId);
    await notebooks.updateOne(
      { notebookId: nbDoc.notebookId },
      { $set: nbDoc },
      { upsert: true }
    );

    // Sync notes belonging to this notebook (Composition persistence)
    await notes.deleteMany({ notebookId: notebook.id });
    const noteDocs = notebook.getNotes().map((note) => note.toDocument(notebook.id));
    if (noteDocs.length > 0) {
      await notes.insertMany(noteDocs);
    }
  }

  public async getDatabaseSummary(): Promise<{
    users: UserDocument[];
    notebooks: NoteBookDocument[];
    notes: NoteDocument[];
  }> {
    const users = await this.getCollection<UserDocument>("users")
      .find({}, { projection: { _id: 0 } })
      .toArray();
    const notebooks = await this.getCollection<NoteBookDocument>("notebooks")
      .find({}, { projection: { _id: 0 } })
      .toArray();
    const notes = await this.getCollection<NoteDocument>("notes")
      .find({}, { projection: { _id: 0 } })
      .toArray();

    return { users, notebooks, notes };
  }
}
