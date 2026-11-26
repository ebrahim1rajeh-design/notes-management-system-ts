import { Note } from "./Note";
import type { User } from "./User";

export interface NoteBookDocument {
  notebookId: number;
  name: string;
  ownerId: number;
  noteIds: number[];
  createdAt: Date;
}

/**
 * Composition: NoteBook and Notes
 * NoteBook owns the lifecycle of its Note instances.
 * Notes are created inside NoteBook via addNote() and destroyed on removeNote() / clearNotes().
 */
export class NoteBook {
  public readonly id: number;
  public name: string;
  private notes: Note[] = [];

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  /**
   * Composition: instantiates and owns the Note inside this NoteBook.
   */
  public addNote(id: number, title: string, content: string, author: User): Note {
    if (this.notes.some((n) => n.id === id)) {
      throw new Error(`Note #${id} already exists in NoteBook "${this.name}".`);
    }
    const note = new Note(id, title, content, author);
    this.notes.push(note);
    return note;
  }

  public removeNote(noteId: number): boolean {
    const index = this.notes.findIndex((n) => n.id === noteId);
    if (index === -1) return false;
    this.notes.splice(index, 1);
    return true;
  }

  public findNoteById(noteId: number): Note | undefined {
    return this.notes.find((n) => n.id === noteId);
  }

  public getNotes(): Note[] {
    return [...this.notes];
  }

  public clearNotes(): void {
    this.notes = [];
  }

  public toDocument(ownerId: number): NoteBookDocument {
    return {
      notebookId: this.id,
      name: this.name,
      ownerId,
      noteIds: this.notes.map((n) => n.id),
      createdAt: new Date(),
    };
  }
}
