const { nanoid } = require('nanoid');

class Book {
  constructor() {
    this.books = [];
  }

  addBook({ name, year, author, summary, publisher, pageCount, readPage, reading }) {
    const id = nanoid(16);
    const insertedAt = new Date().toISOString();
    const updatedAt = insertedAt;
    const finished = pageCount === readPage;

    const newBook = {
      id, name, year, author, summary, publisher, pageCount, readPage, finished, reading, insertedAt, updatedAt
    };

    this.books.push(newBook);
    return id;
  }

  getBooks() {
    return this.books;
  }

  getBookById(id) {
    return this.books.find(book => book.id === id);
  }

  editBook(id, { name, year, author, summary, publisher, pageCount, readPage, reading }) {
    const index = this.books.findIndex(book => book.id === id);
    
    if (index === -1) {
      return false;
    }

    const updatedAt = new Date().toISOString();
    const finished = pageCount === readPage;

    this.books[index] = {
      ...this.books[index],
      name,
      year,
      author,
      summary,
      publisher,
      pageCount,
      readPage,
      finished,
      reading,
      updatedAt
    };

    return true;
  }

  deleteBook(id) {
    const index = this.books.findIndex(book => book.id === id);
    
    if (index === -1) {
      return false;
    }

    this.books.splice(index, 1);
    return true;
  }
}

module.exports = Book;