// javascript

const myLibrary = [];
const newBookDialog = document.querySelector("#new-book-dialog");
const newBookForm = document.querySelector("#new-book-form");
const newBookButton = document.querySelector("#new-book-button");
const cancelButton = document.querySelector("#cancel-button");

function Book(title, author, pages, read) { // Constructor function for creating book objects
  this.id = crypto.randomUUID(); // Generate a unique ID for each book using the crypto API
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

function addBookToLibrary(title, author, pages, read) { // Function to create a new book and add it to the library
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
  return book;
}

function displayBooks() { // Function to loop through the array and display each book as a card
  const libraryContainer = document.querySelector("#library-container");
  libraryContainer.textContent = "";

  myLibrary.forEach((book) => {
    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card");
    bookCard.dataset.id = book.id;

    const title = document.createElement("h2");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.textContent = `Author: ${book.author}`;

    const pages = document.createElement("p");
    pages.textContent = `Pages: ${book.pages}`;

    const readStatus = document.createElement("p");
    readStatus.textContent = book.read ? "Read" : "Not read yet";

    bookCard.append(title, author, pages, readStatus);
    libraryContainer.appendChild(bookCard);
  });
}

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, true);
addBookToLibrary("Dune", "Frank Herbert", 412, false);
addBookToLibrary("The Left Hand of Darkness", "Ursula K. Le Guin", 304, true);

newBookButton.addEventListener("click", () => { // Open the dialog when the "Add New Book" button is clicked
  newBookDialog.showModal();
});

cancelButton.addEventListener("click", () => { // Close the dialog and reset the form when the "Cancel" button is clicked
  newBookForm.reset();
  newBookDialog.close();
});

newBookForm.addEventListener("submit", (event) => { // Handle the form submission when the "Add Book" button is clicked
  event.preventDefault(); // Stop the form from trying to submit to a server and reload the page

  const title = newBookForm.elements.title.value;
  const author = newBookForm.elements.author.value;
  const pages = Number(newBookForm.elements.pages.value);
  const read = newBookForm.elements.read.checked;

  addBookToLibrary(title, author, pages, read);
  displayBooks();

  newBookForm.reset();
  newBookDialog.close();
});

displayBooks();
