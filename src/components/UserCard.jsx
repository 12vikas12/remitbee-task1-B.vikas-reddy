import './UserCard.css';

function UserCard({ user, index }) {
  return (
    <div 
      className="user-card" 
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="card-header">
        <div className="avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div className="user-info">
          <h3 className="user-name">{user.name}</h3>
          <p className="user-username">@{user.username}</p>
        </div>
      </div>
      
      <div className="card-body">
        <div className="info-item">
          <span className="icon">📧</span>
          <span className="info-text">{user.email}</span>
        </div>
        
        <div className="info-item">
          <span className="icon">📱</span>
          <span className="info-text">{user.phone.split(' ')[0]}</span>
        </div>
        
        <div className="info-item">
          <span className="icon">🏢</span>
          <span className="info-text">{user.company.name}</span>
        </div>
        
        <div className="info-item">
          <span className="icon">📍</span>
          <span className="info-text">{user.address.city}</span>
        </div>
        
        <div className="info-item">
          <span className="icon">🌐</span>
          <a 
            href={`https://${user.website}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="website-link"
          >
            {user.website}
          </a>
        </div>
      </div>
    </div>
  );
}

export default UserCard;
