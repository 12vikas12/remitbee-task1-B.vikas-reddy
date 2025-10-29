import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import UserCard from './components/UserCard';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    const filtered = users.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [searchTerm, users]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) throw new Error('Failed to fetch users');
      const data = await response.json();
      setUsers(data);
      setFilteredUsers(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">
            <span className="gradient-text">User Directory</span>
          </h1>
          <p className="subtitle">Discover amazing people from around the world</p>
        </header>

        <SearchBar 
          searchTerm={searchTerm} 
          onSearchChange={setSearchTerm}
          resultsCount={filteredUsers.length}
        />

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading users...</p>
          </div>
        )}

        {error && (
          <div className="error">
            <p>⚠️ {error}</p>
            <button onClick={fetchUsers} className="retry-btn">Try Again</button>
          </div>
        )}

        {!loading && !error && (
          <div className="users-grid">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user, index) => (
                <UserCard key={user.id} user={user} index={index} />
              ))
            ) : (
              <div className="no-results">
                <p>😔 No users found matching "{searchTerm}"</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
