function SearchBar({ query, setQuery, onSearch }) {
  return (
    <div className="flex justify-center gap-2 mb-6">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a book..."
        className="border p-2 w-64 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        onClick={onSearch}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-all"
      >
        Search
      </button>
    </div>
  );
}

export default SearchBar;
