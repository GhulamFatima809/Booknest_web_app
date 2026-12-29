import { getBook, getAuthor } from "./api.js";
import { addBook } from "./storage.js";
import { updateBadge } from "./badge.js";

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
// saves this book when the button is clicked
function setupAddButton(book) {
  document.querySelector("#add-btn").addEventListener("click", () => {
    const added = addBook({
      id: id,
      title: book.title,
      author: document.querySelector("#author").textContent,
      cover: document.querySelector("#cover").getAttribute("src"),
      status: "want",
    });
    updateBadge();

    document.querySelector("#list-message").textContent = added
      ? "Added to your reading list!"
      : "This book is already in your list.";
  });
}
// gets the book, runs two fn's above, if book can't load then it shows "sorry" page
async function loadBook() {
  try {
    const book = await getBook(id);
    showBook(book);
    await showAuthors(book);
    setupAddButton(book);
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