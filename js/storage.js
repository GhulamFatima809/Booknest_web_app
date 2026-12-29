const KEY = "booknest-reading-list";

// get all saved books, or an empty list & turns text into list
export function getSavedBooks() {
  return JSON.parse(localStorage.getItem(KEY)) || [];
}
//turns list into text
function saveBooks(books) {
  localStorage.setItem(KEY, JSON.stringify(books));
}

// add a book, but not twice
export function addBook(book) {
  const books = getSavedBooks();
  if (books.some((item) => item.id === book.id)) {
    return false;
  }
  books.push(book);
  saveBooks(books);
  return true;
}

export function removeBook(id) {
  saveBooks(getSavedBooks().filter((book) => book.id !== id));
}

export function updateStatus(id, status) {
  const books = getSavedBooks();
  const book = books.find((item) => item.id === id);
  if (book) {
    book.status = status;
    saveBooks(books);
  }
}