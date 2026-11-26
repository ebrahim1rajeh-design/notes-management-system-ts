import type { User } from "./User";

export interface NoteDocument {
  noteId: number;
  title: string;
  content: string;
  userId: number;
  authorName: string;
  notebookId: number;
  createdAt: Date;
}

/**
 * Class: Note
 * Demonstrates Association with User (each Note has an author and userId reference).
 */
export class Note {
  public readonly id: number;
  public title: string;
  public content: string;
  public readonly userId: number;
  public readonly author: User;
  public readonly createdAt: Date;

  constructor(id: number, title: string, content: string, author: User) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.author = author;
    this.userId = author.id;
    this.createdAt = new Date();
  }

  /**
   * Returns a short preview of the note content.
   */
  public preview(maxLength = 40): string {
    if (this.content.length <= maxLength) {
      return this.content;
    }
    return `${this.content.slice(0, maxLength).trimEnd()}...`;
  }

  public toDocument(notebookId: number): NoteDocument {
    return {
      noteId: this.id,
      title: this.title,
      content: this.content,
      userId: this.userId,
      authorName: this.author.name,
      notebookId,
      createdAt: this.createdAt,
    };
  }
}
