import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const { users, services, approveUser, deleteUser, toggleService, jobs } = useData();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleApproveUser = (userId) => {
    approveUser(userId);
    alert('User approved successfully! This will reflect across all dashboards.');
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user? This will remove all their jobs and contracts.')) {
      deleteUser(userId);
      alert('User deleted successfully!');
    }
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  const handleToggleService = (serviceId) => {
    toggleService(serviceId);
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = [
    { title: 'Total Users', value: users.length, change: '+12%', icon: '👥' },
    { title: 'Professionals', value: users.filter(u => u.role === 'professional').length, change: '+8%', icon: '💼' },
    { title: 'Active Jobs', value: jobs.filter(j => j.status !== 'completed').length, change: '+15%', icon: '🛠️' },
    { title: 'Completed Jobs', value: jobs.filter(j => j.status === 'completed').length, change: '+20%', icon: '✅' }
  ];

  return (
    <div className="admin-dashboard">
      <div className="admin-sidebar">
        <div className="sidebar-header">
          <h2>ProConnect</h2>
          <p>Admin Panel</p>
        </div>
        <nav className="sidebar-nav">
          <button 
            className={activeTab === 'overview' ? 'active' : ''} 
            onClick={() => setActiveTab('overview')}
          >
            📊 Overview
          </button>
          <button 
            className={activeTab === 'users' ? 'active' : ''} 
            onClick={() => setActiveTab('users')}
          >
            👥 User Management
          </button>
          <button 
            className={activeTab === 'services' ? 'active' : ''} 
            onClick={() => setActiveTab('services')}
          >
            🛠️ Service Listings
          </button>
          <button 
            className={activeTab === 'settings' ? 'active' : ''} 
            onClick={() => setActiveTab('settings')}
          >
            ⚙️ Platform Settings
          </button>
        </nav>
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">A</div>
            <div>
              <div className="user-name">{user?.name}</div>
              <div className="user-role">{user?.role}</div>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="admin-content">
        <div className="content-header">
          <h1>Dashboard</h1>
          <p>Welcome back, {user?.name}!</p>
        </div>

        {activeTab === 'overview' && (
          <>
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-details">
                    <h3>{stat.title}</h3>
                    <p className="stat-value">{stat.value}</p>
                    <span className="stat-change positive">{stat.change}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="recent-activity">
              <h2>Recent User Activity</h2>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.slice(0, 4).map(usr => (
                      <tr key={usr.id}>
                        <td>{usr.name}</td>
                        <td>{usr.email}</td>
                      <td><span className="role-badge">{usr.role}</span></td>
                      <td><span className={`status-badge ${usr.status.toLowerCase()}`}>{usr.status}</span></td>
                      <td>
                        <button className="action-btn" onClick={() => alert(`User Details:\n\nID: #${usr.id}\nName: ${usr.name}\nEmail: ${usr.email}\nRole: ${usr.role}\nStatus: ${usr.status}\nJoin Date: ${usr.joinDate || 'N/A'}`)}>View</button>
                        {usr.status === 'pending' && (
                          <button className="action-btn" onClick={() => handleApproveUser(usr.id)}>Approve</button>
                        )}
                      </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {activeTab === 'users' && (
          <div className="management-section">
            <div className="section-header">
              <h2>User Management</h2>
              <button className="primary-btn" onClick={() => {
                const name = prompt('Enter user name:');
                const email = prompt('Enter user email:');
                const role = prompt('Enter role (professional/user/support):');
                if (name && email && role) {
                  alert(`New user ${name} will be added with email ${email} and role ${role}`);
                }
              }}>+ Add New User</button>
            </div>
            <div className="filters">
              <input 
                type="text" 
                placeholder="Search users..." 
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <select className="filter-select">
                <option>All Roles</option>
                <option>Professional</option>
                <option>User</option>
                <option>Support</option>
              </select>
              <select className="filter-select">
                <option>All Status</option>
                <option>Active</option>
                <option>Pending</option>
                <option>Inactive</option>
              </select>
            </div>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(usr => (
                    <tr key={usr.id}>
                      <td>#{usr.id}</td>
                      <td>{usr.name}</td>
                      <td>{usr.email}</td>
                      <td><span className="role-badge">{usr.role}</span></td>
                      <td><span className={`status-badge ${usr.status.toLowerCase()}`}>{usr.status}</span></td>
                      <td>
                        <button className="action-btn" onClick={() => {
                          const newName = prompt(`Edit user name:`, usr.name);
                          const newEmail = prompt(`Edit email:`, usr.email);
                          if (newName && newEmail) alert(`User ${usr.name} updated to:\nName: ${newName}\nEmail: ${newEmail}`);
                        }}>Edit</button>
                        {usr.status === 'pending' && (
                          <button className="action-btn" onClick={() => handleApproveUser(usr.id)}>Approve</button>
                        )}
                        <button className="action-btn delete" onClick={() => handleDeleteUser(usr.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="management-section">
            <div className="section-header">
              <h2>Service Listings</h2>
              <button className="primary-btn" onClick={() => {
                const name = prompt('Enter service name:');
                const category = prompt('Enter category (Home Repair/Home Services/Home Improvement):');
                if (name && category) {
                  alert(`New service ${name} in category ${category} will be added`);
                }
              }}>+ Add New Service</button>
            </div>
            <div className="services-grid">
              {services.map(service => (
                <div key={service.id} className="service-card">
                  <div className="service-header">
                    <h3>{service.name}</h3>
                    <span className={`status-badge ${service.status.toLowerCase()}`}>{service.status}</span>
                  </div>
                  <p className="service-category">📁 {service.category}</p>
                  <p className="service-stats">👥 {service.professionals} Professionals</p>
                  <div className="service-actions">
                    <button className="action-btn" onClick={() => alert(`Service Details:\n\nName: ${service.name}\nCategory: ${service.category}\nStatus: ${service.status}\nProfessionals: ${service.professionals}`)}>View</button>
                    <button className="action-btn secondary" onClick={() => {
                      const newName = prompt(`Edit service name:`, service.name);
                      if (newName) alert(`Service updated to: ${newName}`);
                    }}>Edit</button>
                    <button 
                      className={`action-btn ${service.status === 'Active' ? 'danger' : ''}`}
                      onClick={() => handleToggleService(service.id)}
                    >
                      {service.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="management-section">
            <h2>Platform Settings</h2>
            <div className="settings-container">
              <div className="setting-group">
                <h3>General Settings</h3>
                <div className="setting-item">
                  <label>Platform Name</label>
                  <input type="text" defaultValue="ProConnect" />
                </div>
                <div className="setting-item">
                  <label>Support Email</label>
                  <input type="email" defaultValue="support@proconnect.com" />
                </div>
                <div className="setting-item">
                  <label>Commission Rate (%)</label>
                  <input type="number" defaultValue="15" />
                </div>
              </div>

              <div className="setting-group">
                <h3>Security Settings</h3>
                <div className="setting-item">
                  <label className="checkbox-label">
                    <input type="checkbox" defaultChecked />
                    <span>Enable Two-Factor Authentication</span>
                  </label>
                </div>
                <div className="setting-item">
                  <label className="checkbox-label">
                    <input type="checkbox" defaultChecked />
                    <span>Require Email Verification</span>
                  </label>
                </div>
              </div>

              <div className="setting-group">
                <h3>Notification Settings</h3>
                <div className="setting-item">
                  <label className="checkbox-label">
                    <input type="checkbox" defaultChecked />
                    <span>Send Welcome Emails</span>
                  </label>
                </div>
                <div className="setting-item">
                  <label className="checkbox-label">
                    <input type="checkbox" defaultChecked />
                    <span>Send Weekly Reports</span>
                  </label>
                </div>
              </div>

              <button className="primary-btn" onClick={() => alert('Platform settings saved successfully!')}>Save Settings</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
