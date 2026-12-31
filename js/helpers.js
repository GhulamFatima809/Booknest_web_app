// gives the address of cover picture or grey if there is no cover
export function getCoverUrl(coverId, size) {
  return coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`
    : "assets/cover.png";
}

// make a cover picture
export function createCover(src, title) {
  const cover = document.createElement("img");
  cover.src = src;
  cover.alt = `Cover of ${title}`;
  return cover;
}

// make any element that only has text, like p or li
export function createText(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}