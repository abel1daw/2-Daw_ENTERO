let bookStore = {
  books: [
    { title: "1984", author: "George Orwell", price: 15, category: "Fiction" },
    { title: "Sapiens", author: "Yuval Noah Harari", price: 20, category: "Non-fiction" },
  ],

  addBook(title, author, price, category) {
    this.books.push({ title, author, price, category });
  },

  getBooksByCategory(category) {
    return this.books.filter(book => book.category === category);
  }
};

bookStore.addBook("El Hobbit", "J.R.R. Tolkien", 18, "Ficcion");
bookStore.addBook("Harry Potter", "J.K. Rowling", 22, "Ficcion");

let totalPrice = bookStore.books.reduce((sum, book) => sum + book.price, 0);

let expensiveBooks = bookStore.books.filter(book => book.price > 18);

let sortedBooks = [...bookStore.books].sort((a, b) => b.price - a.price);

console.log(bookStore.books);
console.log("Total Price:", totalPrice);
console.log("Books over $18:", expensiveBooks);
console.log("Sorted by Price (desc):", sortedBooks);
console.log("Science Books:", bookStore.getBooksByCategory("Science"));
