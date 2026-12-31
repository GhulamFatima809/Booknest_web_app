import { searchBooks } from "./api.js";
import { getCoverUrl, createCover, createText } from "./helpers.js";


const form = document.querySelector(".hero form");
const searchInput = document.querySelector("#search");
const bookGrid = document.querySelector(".book-grid");
const statusText = document.querySelector("#status");
const heading = document.querySelector(".books h2");
const sortSelect = document.querySelector("#sort");
const coverCheckbox = document.querySelector("#has-cover");

// keeps the books from the last search
let currentBooks = [];

// turns the spinner on or off
function showStatus(message, isLoading = false) {
  statusText.textContent = message;
  statusText.classList.toggle("spinner", isLoading);
}

// makee one card with cover title and year
function createBookCard(book) {
  const card = document.createElement("article");
  card.className = "book-card";

  const query = new URLSearchParams(window.location.search).get("q") || "";
  const id = book.key.replace("/works/", "");
  const link = createText("a", book.title);
  link.href = `book.html?id=${id}&q=${encodeURIComponent(query)}`;

  const title = document.createElement("h3");
  title.append(link);

  const cover = createCover(getCoverUrl(book.cover_i, "M"), book.title);
  const author = createText("p", book.author_name?.join(", ") || "Unknown author");
  const year = createText("p", book.first_publish_year || "Year unknown");

  card.append(cover, title, author, year);
  return card;
}
// makes card for every book and put all one the page
function showBooks(books) {
  const cards = books.map(createBookCard);
  bookGrid.replaceChildren(...cards);
}
// puts the books in the order the user picked
function sortBooks(books, order) {
  const sorted = [...books];

  if (order === "newest") {
    sorted.sort((a, b) => (b.first_publish_year || 0) - (a.first_publish_year || 0));
  } else if (order === "oldest") {
    sorted.sort((a, b) => (a.first_publish_year || 9999) - (b.first_publish_year || 9999));
  } else if (order === "title") {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  }

  return sorted;
}

// shows the saved books again, without a new API call
function updateResults() {
  let books = currentBooks;

  if (coverCheckbox.checked) {
    books = books.filter((book) => book.cover_i);
  }

  showBooks(sortBooks(books, sortSelect.value));

  if (currentBooks.length === 0) {
    showStatus("No books found. Try another word.");
  } else if (books.length === 0) {
    showStatus("No books with a cover. Untick the box to see all books.");
  } else {
    showStatus("");
  }
}
// it does the search & shows the books
async function runSearch(query) {
  heading.textContent = `Results for "${query}"`;
  bookGrid.replaceChildren();
  currentBooks = [];
  showStatus("Loading books...", true);

  try {
    const books = await searchBooks(query);
    currentBooks = books;
    updateResults();
  } catch (error) {
    showStatus("Something went wrong. Please try again.");
  }
}

// it runs when someone clicks searches or press enter
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const query = searchInput.value.trim();
  if (query === "") {
    return;
  }

  // save the search word in the address
  history.replaceState(null, "", `?q=${encodeURIComponent(query)}`);
  runSearch(query);
});

// runs when the user picks a new order
sortSelect.addEventListener("change", () => {
  if (currentBooks.length > 0) {
    updateResults();
  }
});
// runs when the user ticks or unticks the box
coverCheckbox.addEventListener("change", () => {
  if (currentBooks.length > 0) {
    updateResults();
  }
});

// if the address already has a search word, search again
const savedQuery = new URLSearchParams(window.location.search).get("q");
if (savedQuery) {
  searchInput.value = savedQuery;
  runSearch(savedQuery);
}