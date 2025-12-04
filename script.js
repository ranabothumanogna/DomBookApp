let books = [];
const bookList = document.getElementById("bookList");
const bookForm = document.getElementById("bookForm");
const sortAscBtn = document.getElementById("sortAsc");
const sortDescBtn = document.getElementById("sortDesc");
const filterCategory = document.getElementById("filterCategory");

const imageUrl = "https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg";

// Add Book
bookForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const category = document.getElementById("category").value;

  const book = { title, author, category, imageUrl };
  books.push(book);
  renderBooks(books);

  bookForm.reset();
});

// Render Books
function renderBooks(bookArray) {
  bookList.innerHTML = "";
  bookArray.forEach((book, index) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${book.imageUrl}" alt="Book Image">
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Category:</strong> ${book.category}</p>
      <button class="deleteBtn" onclick="deleteBook(${index})">Delete</button>
    `;
    bookList.appendChild(card);
  });
}

// Delete Book
function deleteBook(index) {
  books.splice(index, 1);
  renderBooks(books);
}

// Sort Ascending
sortAscBtn.addEventListener("click", () => {
  books.sort((a, b) => a.title.localeCompare(b.title));
  renderBooks(books);
});

// Sort Descending
sortDescBtn.addEventListener("click", () => {
  books.sort((a, b) => b.title.localeCompare(a.title));
  renderBooks(books);
});

// Filter by Category
filterCategory.addEventListener("change", () => {
  const selected = filterCategory.value;
  if (selected === "All") {
    renderBooks(books);
  } else {
    const filtered = books.filter(book => book.category === selected);
    renderBooks(filtered);
  }
});
