import { useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);

  const searchBooks = async () => {
    if (!query) return;
    const res = await fetch(`https://openlibrary.org/search.json?title=${query}`);
    const data = await res.json();
    setBooks(data.docs.slice(0, 18)); 
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      <h1 className="text-3xl font-bold text-center mb-6 ">📚 Book Finder</h1>

      <div className="flex justify-center gap-2 mb-10">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a book..."
          className="border p-2 w-64 rounded shadow-sm"
        />
        <button
          onClick={searchBooks}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Search
        </button>
      </div>
       <br /> <br />
      
      <div className="grid grid-cols-3 gap-6 justify-center my-1 ">
        {books.map((book, index) => (
          <div
            key={book.key || index}
            className="bg-white p-4 rounded-xl shadow flex flex-col items-center text-center h-[300px] w-[200px] mx-auto"
          >
            
            {book.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                alt={book.title}
                className="w-[120px] h-[160px] object-cover rounded mb-3"
              />
            ) : (
              <div className="w-[120px] h-[160px] bg-gray-200 flex items-center justify-center text-gray-500 mb-3 rounded">
                No Image
              </div>
            )}

           
            <h3
              className="font-semibold text-sm text-gray-800 leading-tight mb-1 w-[180px] truncate"
              title={book.title}
            >
              {book.title}
            </h3>
            <p className="text-xs text-gray-600">
              {book.author_name?.[0] || "Unknown Author"}
            </p>
            <p className="text-[10px] text-gray-400">
              {book.first_publish_year ? `📅 ${book.first_publish_year}` : ""}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
