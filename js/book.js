import { getBook, getAuthor } from "./api.js";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// puts the title, description, cover and subjects on the page.


function showBook(book) {
  document.title = `BookNest - ${book.title}`;
  document.querySelector("#title").textContent = book.title;

  // description can be text, an object, or missing
  const description = book.description?.value || book.description;
  document.querySelector("#description").textContent =
    description || "No description available.";

  // use the first real cover, or keep the grey one
  const coverId = book.covers?.find((number) => number > 0);
  const cover = document.querySelector("#cover");
  cover.alt = `Cover of ${book.title}`;
  if (coverId) {
    cover.src = `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`;
  }

  // show only the first 8 subjects
  const subjects = book.subjects?.slice(0, 8) || ["No subjects available"];
  const items = subjects.map((subject) => {
    const item = document.createElement("li");
    item.textContent = subject;
    return item;
  });
  document.querySelector("#subjects").replaceChildren(...items);
}

// gets the authors name & show them

async function showAuthors(book) {
  const authorText = document.querySelector("#author");

  try {
    const authors = await Promise.all(
      (book.authors || []).map((item) => getAuthor(item.author.key))
    );
    const names = authors.map((author) => author.name);
    authorText.textContent = names.join(", ") || "Unknown author";
  } catch (error) {
    authorText.textContent = "Unknown author";
  }
}
// gets the book, runs two fn's above, if book can't load then it shows "sorry" page

async function loadBook() {
  try {
    const book = await getBook(id);
    showBook(book);
    showAuthors(book);
  } catch (error) {
    document.querySelector(".book-details").textContent =
      "Sorry, we could not load this book. Please try again.";
  }
}
const query = params.get("q");
if (query) {
  document.querySelector("#back-link").href =
    `index.html?q=${encodeURIComponent(query)}`;
}

loadBook();