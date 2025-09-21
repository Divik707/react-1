import React, { useState } from "react";

const LibraryManagement = () => {
  // Initial book list
  const [books, setBooks] = useState([
    { title: "1984", author: "George Orwell" },
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { title: "To Kill a Mockingbird", author: "Harper Lee" },
  ]);

  // States for search and adding new books
  const [search, setSearch] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");

  // Filter books dynamically based on search input
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  // Add a new book
  const addBook = () => {
    if (newTitle.trim() && newAuthor.trim()) {
      setBooks([...books, { title: newTitle, author: newAuthor }]);
      setNewTitle("");
      setNewAuthor("");
    }
  };

  // Remove a book
  const removeBook = (index) => {
    const updatedBooks = books.filter((_, i) => i !== index);
    setBooks(updatedBooks);
  };

  return (
    <div className="border p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Library Management</h1>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search by title or author"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 mb-4 w-full"
      />

      {/* Add Book Inputs */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="New book title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          className="border p-2 flex-1"
        />
        <input
          type="text"
          placeholder="New book author"
          value={newAuthor}
          onChange={(e) => setNewAuthor(e.target.value)}
          className="border p-2 flex-1"
        />
        <button
          onClick={addBook}
          className="border px-4 py-2 bg-blue-500 text-white rounded"
        >
          Add Book
        </button>
      </div>

      {/* Book List */}
      <div className="space-y-2">
        {filteredBooks.map((book, index) => (
          <div
            key={index}
            className="flex justify-between items-center border p-2 rounded"
          >
            <span>
              <strong>{book.title}</strong> by {book.author}
            </span>
            <button
              onClick={() => removeBook(index)}
              className="border px-2 py-1 rounded bg-red-500 text-white"
            >
              Remove
            </button>
          </div>
        ))}
        {filteredBooks.length === 0 && (
          <p className="text-gray-500">No books found</p>
        )}
      </div>
    </div>
  );
};

export default LibraryManagement;
