import { User, UserDocument } from "./User";
import { NoteBook } from "./NoteBook";

/**
 * Inheritance: Admin extends User
 * Adds administrative note management capabilities.
 */
export class Admin extends User {
  public readonly role: "admin" = "admin";

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    super(id, name, email, password, phone, age);
  }

  /**
   * Allows the admin to update or delete notes inside any NoteBook.
   */
  public manageNote(
    notebook: NoteBook,
    action: "update" | "delete",
    noteId: number,
    updates?: { title?: string; content?: string }
  ): boolean {
    if (action === "delete") {
      const removed = notebook.removeNote(noteId);
      console.log(
        removed
          ? `[Admin ${this.name}] Deleted Note #${noteId} from NoteBook "${notebook.name}".`
          : `[Admin ${this.name}] Note #${noteId} not found in NoteBook "${notebook.name}".`
      );
      return removed;
    }

    const note = notebook.findNoteById(noteId);
    if (!note) {
      console.log(
        `[Admin ${this.name}] Note #${noteId} not found in NoteBook "${notebook.name}".`
      );
      return false;
    }

    if (updates?.title !== undefined) note.title = updates.title;
    if (updates?.content !== undefined) note.content = updates.content;
    console.log(
      `[Admin ${this.name}] Updated Note #${noteId} in NoteBook "${notebook.name}".`
    );
    return true;
  }

  public override displayInfo(): void {
    console.log(
      `[Admin #${this.id}] Name: ${this.name} | Email: ${this.email} | Phone: ${this.phone} | Age: ${this.age} | Role: ${this.role}`
    );
  }

  public override toDocument(): UserDocument {
    return {
      ...super.toDocument(),
      role: "admin",
    };
  }
}
