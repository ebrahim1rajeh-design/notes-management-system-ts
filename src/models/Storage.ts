/**
 * Generics: Data Storage
 * Generic container capable of storing any type of data T.
 */
export class Storage<T> {
  private items: T[] = [];

  public addItem(item: T): void {
    this.items.push(item);
  }

  public removeItem(predicate: (item: T) => boolean): boolean {
    const initialLength = this.items.length;
    this.items = this.items.filter((item) => !predicate(item));
    return this.items.length < initialLength;
  }

  public getAllItems(): T[] {
    return [...this.items];
  }

  public findItem(predicate: (item: T) => boolean): T | undefined {
    return this.items.find(predicate);
  }

  public count(): number {
    return this.items.length;
  }
}
