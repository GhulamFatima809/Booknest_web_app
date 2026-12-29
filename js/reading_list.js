import { getSavedBooks, removeBook, updateStatus } from "./storage.js";
import { updateBadge } from "./badge.js";

const list = document.querySelector("#reading-list");
const listStatus = document.querySelector("#list-status");

const statuses = {
  want: "Want to read",
  reading: "Reading",
  finished: "Finished",
};

// makes the status dropdown for one book
function createStatusSelect(book) {
  const select = document.createElement("select");
  select.id = `status-${book.id}`;

  for (const value in statuses) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = statuses[value];
    select.append(option);
  }

  select.value = book.status;
  select.addEventListener("change", () => {
    updateStatus(book.id, select.value);
  });
  return select;
}

// makes the remove button for one book
function createRemoveButton(book) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Remove";
  button.setAttribute("aria-label", `Remove ${book.title}`);

  button.addEventListener("click", () => {
    removeBook(book.id);
    showList();
  });
  return button;
}

// makes one row for one saved book
function createRow(book) {
  const row = document.createElement("article");
  row.className = "book-row";

  const cover = document.createElement("img");
  cover.src = book.cover;
  cover.alt = `Cover of ${book.title}`;
  cover.width = 80;

  const link = document.createElement("a");
  link.href = `book.html?id=${book.id}`;
  link.textContent = book.title;

  const title = document.createElement("h2");
  title.append(link);

  const author = document.createElement("p");
  author.textContent = book.author;

  const details = document.createElement("div");
  const select = createStatusSelect(book);
  const label = document.createElement("label");
  label.htmlFor = select.id;
  label.textContent = "Status ";

details.append(title, author, label, select, " ", createRemoveButton(book));

  row.append(cover, details);
  return row;
}

// shows all saved books, or a message if there are none
function showList() {
  const books = getSavedBooks();
  list.replaceChildren(...books.map(createRow));
  listStatus.textContent =
    books.length === 0 ? "Your reading list is empty." : "";
    updateBadge();
}

showList();