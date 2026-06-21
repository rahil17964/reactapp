// Props — parent (App) passes search value and update function as props
function SearchBar({ search, onSearchChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="search">Search Pokemon:</label>
      <input
        id="search"
        type="text"
        placeholder="Type a name, e.g. pikachu"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
