const myLibrary = [];
const newBookDialog = document.querySelector("#new-book-dialog");
const newBookForm = document.querySelector("#new-book-form");
const newBookButton = document.querySelector("#new-book-button");
const cancelButton = document.querySelector("#cancel-button");
const libraryContainer = document.querySelector("#library-container");


class Book {
  constructor(title, author, pages, read) { // Constructor method for creating book objects
    this.id = crypto.randomUUID(); // Generate a unique ID for each book using the crypto API
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
  }

  toggleRead () { // This is a prototype method, so it can be called on any instance of the Book class.
    this.read =! this.read; // Flip the boolean value of the read property
  }
}


function addBookToLibrary(title, author, pages, read) { // Function to create a new book and add it to the library
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
  return book;
}

function removeBookFromLibrary(bookId) { // Function to remove a book from the library using its unique ID
  const bookIndex = myLibrary.findIndex((book) => book.id === bookId);

  if (bookIndex !== -1) {
    myLibrary.splice(bookIndex, 1);
  }
}

function findBookById(bookId) { // Function to find a book in the library using its unique ID
  return myLibrary.find((book) => book.id === bookId);
}

function createBookDetail(labelText, valueText) { // Function to create one catalog-style detail row for a book card
  const detail = document.createElement("p");
  detail.classList.add("book-detail");

  const label = document.createElement("span");
  label.classList.add("detail-label");
  label.textContent = labelText;

  const value = document.createElement("span");
  value.textContent = valueText;

  detail.append(label, value);
  return detail;
}

function displayBooks() { // Function to loop through the array and display each book as a card
  libraryContainer.textContent = "";

  myLibrary.forEach((book) => {
    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card");
    bookCard.dataset.id = book.id; // Store the book's unique ID on the card so button clicks can find the matching book

    const catalogNumber = document.createElement("p");
    catalogNumber.classList.add("catalog-number");
    catalogNumber.textContent = `Catalog ${book.id.slice(0, 8)}`;

    const title = document.createElement("h2");
    title.textContent = book.title;

    const author = createBookDetail("Author", book.author);
    const pages = createBookDetail("Pages", book.pages);
    const readStatus = createBookDetail("Status", book.read ? "Read" : "Not read yet");

    const cardActions = document.createElement("div");
    cardActions.classList.add("card-actions");

    const toggleReadButton = document.createElement("button");
    toggleReadButton.classList.add("toggle-read-button");
    toggleReadButton.type = "button";
    toggleReadButton.textContent = "Read Status";

    const removeButton = document.createElement("button"); // Create a button element
    removeButton.classList.add("remove-book-button"); // Give it a class for styling
    removeButton.type = "button"; // Make sure it does not behave like a submit button in the form
    removeButton.textContent = "Remove"; // Give the button text

    cardActions.append(toggleReadButton, removeButton);
    bookCard.append(catalogNumber, title, author, pages, readStatus, cardActions);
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

libraryContainer.addEventListener("click", (event) => { // Listen for clicks on card action buttons inside the library container
  const removeButton = event.target.closest(".remove-book-button");
  const toggleReadButton = event.target.closest(".toggle-read-button");

  if (!removeButton && !toggleReadButton) {
    return;
  }

  const clickedButton = removeButton || toggleReadButton;
  const bookCard = clickedButton.closest(".book-card");
  const bookId = bookCard.dataset.id;

  if (removeButton) {
    removeBookFromLibrary(bookId);
  }

  if (toggleReadButton) {
    const book = findBookById(bookId);

    if (book) {
      book.toggleRead();
    }
  }

  displayBooks();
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