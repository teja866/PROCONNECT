import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import './UserDashboard.css';

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const { professionals, hiredProfessionals, hireProfessional, endContract } = useData();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favorites, setFavorites] = useState([]);

  const categories = ['all', 'Plumbing', 'Electrical', 'Cleaning', 'Painting', 'Carpentry'];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleHire = (professional, service) => {
    if (!hiredProfessionals.find(p => p.name === professional.name)) {
      hireProfessional(professional, service || professional.services[0]);
      alert(`Successfully hired ${professional.name} for ${service || professional.services[0]}! This will create a new job in the system.`);
    } else {
      alert(`You have already hired ${professional.name}`);
    }
  };

  const handleToggleFavorite = (professionalId) => {
    if (favorites.includes(professionalId)) {
      setFavorites(favorites.filter(id => id !== professionalId));
    } else {
      setFavorites([...favorites, professionalId]);
    }
  };

  const handleEndContract = (contractId) => {
    if (window.confirm('Are you sure you want to end this contract? This will also remove the related job.')) {
      endContract(contractId);
      alert('Contract ended successfully!');
    }
  };

  const filteredProfessionals = professionals.filter(pro => {
    const matchesSearch = pro.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         pro.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (pro.services && pro.services.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesSearch;
  });

  return (
    <div className="user-dashboard">
      <div className="user-sidebar">
        <div className="sidebar-header">
          <h2>ProConnect</h2>
          <p>User Portal</p>
        </div>
        <nav className="sidebar-nav">
          <button 
            className={activeTab === 'search' ? 'active' : ''} 
            onClick={() => setActiveTab('search')}
          >
            🔍 Find Professionals
          </button>
          <button 
            className={activeTab === 'hires' ? 'active' : ''} 
            onClick={() => setActiveTab('hires')}
          >
            💼 My Hires
          </button>
          <button 
            className={activeTab === 'favorites' ? 'active' : ''} 
            onClick={() => setActiveTab('favorites')}
          >
            ⭐ Favorites
          </button>
          <button 
            className={activeTab === 'messages' ? 'active' : ''} 
            onClick={() => setActiveTab('messages')}
          >
            💬 Messages
          </button>
          <button 
            className={activeTab === 'profile' ? 'active' : ''} 
            onClick={() => setActiveTab('profile')}
          >
            👤 Profile
          </button>
        </nav>
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">U</div>
            <div>
              <div className="user-name">{user?.name}</div>
              <div className="user-role">{user?.role}</div>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="user-content">
        <div className="content-header">
          <h1>Welcome, {user?.name}!</h1>
          <p>Find and hire the perfect professional for your needs</p>
        </div>

        {activeTab === 'search' && (
          <div className="search-section">
            <div className="search-controls">
              <div className="search-bar">
                <input
                  type="text"
                  placeholder="Search by name, skill, or service..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
                <button className="search-btn" onClick={() => alert(`Searching for: ${searchQuery || 'all professionals'}`)}>🔍 Search</button>
              </div>
              
              <div className="category-filters">
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat === 'all' ? 'All Categories' : cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="professionals-grid">
              {filteredProfessionals.map(pro => (
                <div key={pro.id} className="professional-card">
                  <div className="pro-header">
                    <div className="pro-avatar">{pro.name.charAt(0)}</div>
                    <div className="pro-info">
                      <h3>{pro.name}</h3>
                      <p className="pro-title">{pro.title}</p>
                    </div>
                    {pro.available && <span className="availability-badge">Available</span>}
                  </div>
                  
                  <div className="pro-rating">
                    <span className="rating-stars">⭐ {pro.rating}</span>
                    <span className="rating-reviews">({pro.jobs} jobs)</span>
                  </div>

                  <div className="pro-skills">
                    {pro.services && pro.services.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>

                  <div className="pro-footer">
                    <span className="pro-rate">Professional</span>
                    <div className="pro-actions">
                      <button 
                        className="action-btn secondary"
                        onClick={() => handleToggleFavorite(pro.id)}
                      >
                        {favorites.includes(pro.id) ? '♥' : '♡'}
                      </button>
                      <button 
                        className="action-btn primary" 
                        onClick={() => handleHire(pro)}
                        disabled={!pro.available}
                      >
                        {pro.available ? 'Hire Now' : 'Unavailable'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'hires' && (
          <div className="management-section">
            <div className="section-header">
              <h2>My Hires</h2>
            </div>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Professional</th>
                    <th>Service</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {hiredProfessionals.map(hire => (
                    <tr key={hire.id}>
                      <td><strong>{hire.name}</strong></td>
                      <td>{hire.service}</td>
                      <td>{hire.startDate}</td>
                      <td><strong>$100</strong></td>
                      <td>
                        <span className={`status-badge ${hire.status.toLowerCase().replace(' ', '-')}`}>
                          {hire.status}
                        </span>
                      </td>
                      <td>
                        <button className="action-btn" onClick={() => handleEndContract(hire.id)}>End Contract</button>
                        <button className="action-btn secondary" onClick={() => alert(`Contract Details:\n\nProfessional: ${hire.name}\nService: ${hire.service}\nStart Date: ${hire.startDate}\nStatus: ${hire.status}\nPayment: $100`)}>View Details</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'favorites' && (
          <div className="management-section">
            <h2>Favorite Professionals</h2>
            <div className="professionals-grid">
              {professionals.slice(0, 3).map(pro => (
                <div key={pro.id} className="professional-card">
                  <div className="pro-header">
                    <div className="pro-avatar">{pro.name.charAt(0)}</div>
                    <div className="pro-info">
                      <h3>{pro.name}</h3>
                      <p className="pro-title">{pro.title}</p>
                    </div>
                  </div>
                  
                  <div className="pro-rating">
                    <span className="rating-stars">⭐ {pro.rating}</span>
                    <span className="rating-reviews">({pro.jobs} jobs)</span>
                  </div>

                  <div className="pro-skills">
                    {pro.services && pro.services.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>

                  <div className="pro-footer">
                    <span className="pro-rate">Professional</span>
                    <div className="pro-actions">
                      <button 
                        className={`action-btn ${favorites.includes(pro.id) ? 'danger' : 'secondary'}`}
                        onClick={() => handleToggleFavorite(pro.id)}
                      >
                        {favorites.includes(pro.id) ? '♥ Favorited' : '♡ Favorite'}
                      </button>
                      <button 
                        className="action-btn primary"
                        onClick={() => handleHire(pro)}
                        disabled={!pro.available}
                      >
                        {pro.available ? 'Hire' : 'Unavailable'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="management-section">
            <h2>Messages</h2>
            <div className="messages-container">
              <div className="message-card">
                <div className="message-avatar">J</div>
                <div className="message-content">
                  <div className="message-header">
                    <strong>John Smith</strong>
                    <span className="message-time">2 hours ago</span>
                  </div>
                  <p className="message-text">Thank you for hiring me! I'll start working on your project tomorrow.</p>
                  <button className="action-btn" onClick={() => {
                    const reply = prompt('Enter your reply to John Smith:');
                    if (reply) alert(`Reply sent: ${reply}`);
                  }}>Reply</button>
                </div>
              </div>
              <div className="message-card">
                <div className="message-avatar">S</div>
                <div className="message-content">
                  <div className="message-header">
                    <strong>Sarah Johnson</strong>
                    <span className="message-time">1 day ago</span>
                  </div>
                  <p className="message-text">I've completed the logo design. Please review and let me know your feedback.</p>
                  <button className="action-btn" onClick={() => {
                    const reply = prompt('Enter your reply to Sarah Johnson:');
                    if (reply) alert(`Reply sent: ${reply}`);
                  }}>Reply</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="management-section">
            <h2>My Profile</h2>
            <div className="profile-container">
              <div className="profile-section">
                <h3>Personal Information</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" id="userName" defaultValue="Jane User" />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" id="userEmail" defaultValue="user@platform.com" />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input type="tel" id="userPhone" defaultValue="+1 234 567 8900" />
                  </div>
                  <div className="form-group">
                    <label>Location</label>
                    <input type="text" id="userLocation" defaultValue="Los Angeles, USA" />
                  </div>
                </div>
              </div>

              <div className="profile-section">
                <h3>Preferences</h3>
                <div className="form-group">
                  <label className="checkbox-label">
                    <input type="checkbox" id="emailNotif" defaultChecked />
                    <span>Receive email notifications</span>
                  </label>
                </div>
                <div className="form-group">
                  <label className="checkbox-label">
                    <input type="checkbox" id="showProfile" defaultChecked />
                    <span>Show my profile to professionals</span>
                  </label>
                </div>
              </div>

              <button className="primary-btn" onClick={() => {
                const name = document.getElementById('userName')?.value;
                const email = document.getElementById('userEmail')?.value;
                const phone = document.getElementById('userPhone')?.value;
                const location = document.getElementById('userLocation')?.value;
                alert(`Profile Updated Successfully!\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nLocation: ${location}`);
              }}>Save Changes</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
