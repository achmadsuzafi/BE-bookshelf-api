const Book = require('../models/Book');
const response = require('../utils/response');

const book = new Book();

const addBookHandler = (request, h) => {
  const { name, year, author, summary, publisher, pageCount, readPage, reading } = request.payload;

  if (!name) {
    return response(h, 'fail', 'Gagal menambahkan buku. Mohon isi nama buku', null, 400);
  }

  if (readPage > pageCount) {
    return response(h, 'fail', 'Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount', null, 400);
  }

  const id = book.addBook({ name, year, author, summary, publisher, pageCount, readPage, reading });
  const isSuccess = book.getBookById(id);

  if (isSuccess) {
    return response(h, 'success', 'Buku berhasil ditambahkan', { bookId: id }, 201);
  }

  return response(h, 'error', 'Buku gagal ditambahkan', null, 500);
};

const getAllBooksHandler = (request, h) => {
  const { name, reading, finished } = request.query;
  let books = book.getBooks();

   // Filter by name (case insensitive)
  if (name !== undefined) {
    const searchName = name.toLowerCase();
    books = books.filter((b) => b.name.toLowerCase().includes(searchName));
  }

  // Filter by reading status
  if (reading !== undefined) {
    const isReading = reading === '1';
    books = books.filter((b) => b.reading === isReading);
  }

  // Filter by finished status
  if (finished !== undefined) {
    const isFinished = finished === '1';
    books = books.filter((b) => b.finished === (finished === '1'));
  }

  // Return only id, name, and publisher
   const formattedBooks = books.map(({ id, name, publisher }) => ({
    id,
    name,
    publisher,
  }));

  return response(h, 'success', 'Buku berhasil diambil', { books: formattedBooks });
};

const getBookByIdHandler = (request, h) => {
  const { id } = request.params;
  const foundBook = book.getBookById(id);

  if (foundBook) {
    return response(h, 'success', 'Buku berhasil diambil', { book: foundBook });
  }

  return response(h, 'fail', 'Buku tidak ditemukan', null, 404);
};

const editBookByIdHandler = (request, h) => {
  const { id } = request.params;
  const { name, year, author, summary, publisher, pageCount, readPage, reading } = request.payload;

  if (!name) {
    return response(h, 'fail', 'Gagal memperbarui buku. Mohon isi nama buku', null, 400);
  }

  if (readPage > pageCount) {
    return response(h, 'fail', 'Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount', null, 400);
  }

  const isUpdated = book.editBook(id, { name, year, author, summary, publisher, pageCount, readPage, reading });

  if (isUpdated) {
    return response(h, 'success', 'Buku berhasil diperbarui');
  }

  return response(h, 'fail', 'Gagal memperbarui buku. Id tidak ditemukan', null, 404);
};

const deleteBookByIdHandler = (request, h) => {
  const { id } = request.params;
  const isDeleted = book.deleteBook(id);

  if (isDeleted) {
    return response(h, 'success', 'Buku berhasil dihapus');
  }

  return response(h, 'fail', 'Buku gagal dihapus. Id tidak ditemukan', null, 404);
};

module.exports = {
  addBookHandler,
  getAllBooksHandler,
  getBookByIdHandler,
  editBookByIdHandler,
  deleteBookByIdHandler
};