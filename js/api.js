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