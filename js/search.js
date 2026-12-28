import { searchBooks } from "./api.js";


const form = document.querySelector(".hero form");
const searchInput = document.querySelector("#search");
const bookGrid = document.querySelector(".book-grid");
const statusText = document.querySelector("#status");
const heading = document.querySelector(".books h2");

// turns the spinner on or off
function showStatus(message, isLoading = false) {
  statusText.textContent = message;
  statusText.classList.toggle("spinner", isLoading);
}

// makee one card with cover title and year
function createBookCard(book) {
  const card = document.createElement("article");
  card.className = "book-card";

  const cover = document.createElement("img");
  cover.src = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : "assets/cover.png";
  cover.alt = `Cover of ${book.title}`;

  const link = document.createElement("a");
  const query = new URLSearchParams(window.location.search).get("q") || "";
  const id = book.key.replace("/works/", "");
  link.href = `book.html?id=${id}&q=${encodeURIComponent(query)}`;
  link.textContent = book.title;

  const title = document.createElement("h3");
  title.append(link);

  const author = document.createElement("p");
  author.textContent = book.author_name
    ? book.author_name.join(", ")
    : "Unknown author";

  const year = document.createElement("p");
  year.textContent = book.first_publish_year || "Year unknown";

  card.append(cover, title, author, year);
  return card;
}
// makes card for every book and put all one the page
function showBooks(books) {
  const cards = books.map(createBookCard);
  bookGrid.replaceChildren(...cards);
}

// it does the search & shows the books
async function runSearch(query) {
  heading.textContent = `Results for "${query}"`;
  bookGrid.replaceChildren();
  showStatus("Loading books...", true);

  try {
    const books = await searchBooks(query);
    showBooks(books);
    showStatus(books.length === 0 ? "No books found. Try another word." : "");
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

// if the address already has a search word, search again
const savedQuery = new URLSearchParams(window.location.search).get("q");
if (savedQuery) {
  searchInput.value = savedQuery;
  runSearch(savedQuery);
}