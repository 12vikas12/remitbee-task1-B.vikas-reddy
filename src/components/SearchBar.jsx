import './SearchBar.css';

function SearchBar({ searchTerm, onSearchChange, resultsCount }) {
  return (
    <div className="search-container">
      <div className="search-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search users by name..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchTerm && (
          <button 
            className="clear-btn"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>
      {searchTerm && (
        <p className="results-count">
          Found {resultsCount} {resultsCount === 1 ? 'user' : 'users'}
        </p>
      )}
    </div>
  );
}

export default SearchBar;
