import type { NoteBook } from "./NoteBook";

export interface UserDocument {
  userId: number;
  name: string;
  email: string;
  phone: string;
  age: number;
  role: "user" | "admin";
  notebookIds: number[];
  createdAt: Date;
}

/**
 * Base Class: User
 * Demonstrates encapsulation (public, private, protected) and
 * Aggregation with NoteBook (a user can own multiple notebooks).
 */
export class User {
  public readonly id: number;
  public name: string;
  public email: string;
  private _password: string;
  protected phone: string;
  private _age!: number;

  // Aggregation: User holds references to NoteBook objects that can exist independently
  protected notebooks: NoteBook[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this._password = password;
    this.phone = phone;
    this.age = age; // Uses setter for 18..60 validation
  }

  public get age(): number {
    return this._age;
  }

  public set age(value: number) {
    if (value < 18 || value > 60) {
      throw new RangeError(`Invalid age (${value}): age must be between 18 and 60.`);
    }
    this._age = value;
  }

  public verifyPassword(candidate: string): boolean {
    return this._password === candidate;
  }

  // Aggregation methods
  public addNotebook(notebook: NoteBook): void {
    const exists = this.notebooks.some((nb) => nb.id === notebook.id);
    if (!exists) {
      this.notebooks.push(notebook);
    }
  }

  public removeNotebook(notebookId: number): boolean {
    const index = this.notebooks.findIndex((nb) => nb.id === notebookId);
    if (index === -1) return false;
    this.notebooks.splice(index, 1);
    return true;
  }

  public getNotebooks(): NoteBook[] {
    return [...this.notebooks];
  }

  public displayInfo(): void {
    console.log(
      `[User #${this.id}] Name: ${this.name} | Email: ${this.email} | Phone: ${this.phone} | Age: ${this._age} | Notebooks: ${this.notebooks.length}`
    );
  }

  public toDocument(): UserDocument {
    return {
      userId: this.id,
      name: this.name,
      email: this.email,
      phone: this.phone,
      age: this._age,
      role: "user",
      notebookIds: this.notebooks.map((nb) => nb.id),
      createdAt: new Date(),
    };
  }
}
