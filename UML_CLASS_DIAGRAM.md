# Part B - UML Class Diagram (Assignment 14)

## 1. UML Class Diagram

```mermaid
classDiagram
    class User {
        +id: number
        +name: string
        +email: string
        -password: string
        #phone: string
        -age: number
        #notebooks: NoteBook[]
        +get age(): number
        +set age(value: number)
        +verifyPassword(candidate: string): boolean
        +addNotebook(notebook: NoteBook): void
        +removeNotebook(notebookId: number): boolean
        +getNotebooks(): NoteBook[]
        +displayInfo(): void
        +toDocument(): UserDocument
    }

    class Admin {
        +role: "admin"
        +manageNote(notebook: NoteBook, action: string, noteId: number, updates?: object): boolean
        +displayInfo(): void
        +toDocument(): UserDocument
    }

    class NoteBook {
        +id: number
        +name: string
        -notes: Note[]
        +addNote(id: number, title: string, content: string, author: User): Note
        +removeNote(noteId: number): boolean
        +findNoteById(noteId: number): Note
        +getNotes(): Note[]
        +clearNotes(): void
        +toDocument(ownerId: number): NoteBookDocument
    }

    class Note {
        +id: number
        +title: string
        +content: string
        +userId: number
        +author: User
        +createdAt: Date
        +preview(maxLength?: number): string
        +toDocument(notebookId: number): NoteDocument
    }

    class Storage~T~ {
        -items: T[]
        +addItem(item: T): void
        +removeItem(predicate: Function): boolean
        +getAllItems(): T[]
        +findItem(predicate: Function): T
        +count(): number
    }

    Admin --|> User : Inheritance
    User "1" o-- "0..*" NoteBook : Aggregation
    NoteBook "1" *-- "0..*" Note : Composition
    Note "0..*" --> "1" User : Association (author)
```

---

## 2. Identified Relationships

| Relationship | Classes Involved | UML Symbol | Explanation |
| :--- | :--- | :--- | :--- |
| **Inheritance** | `Admin` $\rightarrow$ `User` | `--\|>` | `Admin` extends `User`, inherits its properties and methods, overrides `displayInfo()`, and adds `manageNote()`. |
| **Composition** | `NoteBook` $\rightarrow$ `Note` | `*--` | `NoteBook` owns the lifecycle of `Note` objects (`addNote()` creates `Note` inside `NoteBook`; removing/clearing deletes them). |
| **Aggregation** | `User` $\rightarrow$ `NoteBook` | `o--` | A `User` can own multiple `NoteBook` objects, while `NoteBook` instances can exist independently of `User`. |
| **Association** | `Note` $\rightarrow$ `User` | `-->` | Each `Note` has an `author: User` and `userId` referencing the `User` who created it, without owning `User`. |
