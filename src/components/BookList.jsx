import React, { useState, useEffect } from "react";

export default function BooksGrid() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("https://openlibrary.org/search.json?q=horror")
      .then((res) => res.json())
      .then((data) => setBooks(data.docs.slice(0, 12)))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-100 to-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center mb-8 text-indigo-700 drop-shadow-sm">
        📚 Book Finder (Horror Category)
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {books.map((book, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-[360px]"
          >
            <div className="h-[180px] w-full bg-gray-200 flex items-center justify-center">
              {book.cover_i ? (
                <img
                  src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                  alt={book.title}
                  className="h-full w-full object-cover rounded-t-xl"
                />
              ) : (
                <span className="text-gray-500 text-sm">No Image</span>
              )}
            </div>

            <div className="flex-grow flex flex-col justify-between p-4">
              <div>
                <h2 className="font-semibold text-base text-gray-800 line-clamp-2">
                  {book.title}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {book.author_name ? book.author_name[0] : "Unknown Author"}
                </p>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                📅 {book.first_publish_year || "N/A"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
