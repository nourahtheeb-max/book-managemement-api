const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Book Management API is running");
});

let books = [];

// Create Book
app.post("/api/books", (req, res) => {
    const book = {
        id: books.length + 1,
        title: req.body.title,
        author: req.body.author,
        publishedDate: req.body.publishedDate,
        numberOfPages: req.body.numberOfPages,
    };

    books.push(book);
    res.status(201).json(book);
});

// Get All Books
app.get("/api/books", (req, res) => {
    res.json(books);
});

// Get Book By ID
app.get("/api/books/:id", (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    res.json(book);
});

// Update Book
app.put("/api/books/:id", (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    book.title = req.body.title || book.title;
    book.author = req.body.author || book.author;
    book.publishedDate = req.body.publishedDate || book.publishedDate;
    book.numberOfPages = req.body.numberOfPages || book.numberOfPages;

    res.json(book);
});

// Delete Book
app.delete("/api/books/:id", (req, res) => {
    const bookIndex = books.findIndex(b => b.id === parseInt(req.params.id));

    if (bookIndex === -1) {
        return res.status(404).json({ message: "Book not found" });
    }

    books.splice(bookIndex, 1);

    res.json({ message: "Book deleted successfully" });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});