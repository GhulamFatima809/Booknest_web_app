// Booknest APIs
const API_URL = "https://openlibrary.org/search.json";

export async function searchBooks(query) {
  const fields = "key,title,author_name,first_publish_year,cover_i";
  const url = `${API_URL}?q=${encodeURIComponent(query)}&fields=${fields}&limit=20`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Could not get books");
  }

  const data = await response.json();
  return data.docs;
}
// ask openlib for one book
export async function getBook(id) {
  const response = await fetch(`https://openlibrary.org/works/${id}.json`);

  if (!response.ok) {
    throw new Error("Could not get book");
  }

  return response.json();
}
// ask open lib for one author
export async function getAuthor(key) {
  const response = await fetch(`https://openlibrary.org${key}.json`);

  if (!response.ok) {
    throw new Error("Could not get author");
  }

  return response.json();
}