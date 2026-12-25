import { searchBooks } from "./api.js";

// const books = await searchBooks("tolkien");
// console.log(books);
const form = document.querySelector(".hero form");
const searchInput = document.querySelector("#search");
const bookGrid = document.querySelector(".book-grid");
const statusText = document.querySelector("#status");
const heading = document.querySelector(".books h2");

function showStatus(message, isLoading = false) {
  statusText.textContent = message;
  statusText.classList.toggle("spinner", isLoading);
}

function createBookCard(book) {
  const card = document.createElement("article");
  card.className = "book-card";

  const cover = document.createElement("img");
  cover.src = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : "assets/cover.png";
  cover.alt = `Cover of ${book.title}`;

  const link = document.createElement("a");
  link.href = `book.html?id=${book.key.replace("/works/", "")}`;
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

function showBooks(books) {
  const cards = books.map(createBookCard);
  bookGrid.replaceChildren(...cards);
}


form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const query = searchInput.value.trim();
  if (query === "") {
    return;
  }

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
});