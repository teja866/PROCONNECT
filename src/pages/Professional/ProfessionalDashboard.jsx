import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import './ProfessionalDashboard.css';

const ProfessionalDashboard = () => {
  const { user, logout } = useAuth();
  const { jobs, services, toggleService, completeJob } = useData();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [messages, setMessages] = useState([
    { id: 1, from: 'Sarah Johnson', message: 'Can we discuss the project timeline?', time: '2 hours ago', unread: true },
    { id: 2, from: 'Emily Davis', message: 'The work looks great!', time: '5 hours ago', unread: true },
    { id: 3, from: 'Mike Wilson', message: 'When can you start?', time: '1 day ago', unread: false }
  ]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleCompleteJob = (jobId) => {
    completeJob(jobId);
    alert('Job marked as completed! This will update the User dashboard.');
  };

  const handleToggleService = (serviceId) => {
    toggleService(serviceId);
    alert('Service status updated across all dashboards!');
  };

  const handleMarkAsRead = (msgId) => {
    setMessages(messages.map(m => 
      m.id === msgId ? { ...m, unread: false } : m
    ));
  };

  const stats = [
    { title: 'Active Jobs', value: jobs.filter(j => j.status !== 'completed').length, icon: '💼' },
    { title: 'Completed', value: jobs.filter(j => j.status === 'completed').length, icon: '✅' },
    { title: 'Total Services', value: services.length, icon: '🛠️' },
    { title: 'Active Services', value: services.filter(s => s.active).length, icon: '⭐' }
  ];

  const activeJobs = jobs.filter(j => j.status !== 'completed');

  return (
    <div className="professional-dashboard">
      <div className="professional-sidebar">
        <div className="sidebar-header">
          <h2>ProConnect</h2>
          <p>Professional Panel</p>
        </div>
        <nav className="sidebar-nav">
          <button 
            className={activeTab === 'overview' ? 'active' : ''} 
            onClick={() => setActiveTab('overview')}
          >
            📊 Dashboard
          </button>
          <button 
            className={activeTab === 'jobs' ? 'active' : ''} 
            onClick={() => setActiveTab('jobs')}
          >
            💼 Active Jobs
          </button>
          <button 
            className={activeTab === 'services' ? 'active' : ''} 
            onClick={() => setActiveTab('services')}
          >
            🛠️ My Services
          </button>
          <button 
            className={activeTab === 'profile' ? 'active' : ''} 
            onClick={() => setActiveTab('profile')}
          >
            👤 Profile
          </button>
          <button 
            className={activeTab === 'messages' ? 'active' : ''} 
            onClick={() => setActiveTab('messages')}
          >
            💬 Messages
            {messages.filter(m => m.unread).length > 0 && (
              <span className="notification-badge">{messages.filter(m => m.unread).length}</span>
            )}
          </button>
        </nav>
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">P</div>
            <div>
              <div className="user-name">{user?.name}</div>
              <div className="user-role">{user?.role}</div>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="professional-content">
        <div className="content-header">
          <h1>Welcome Back!</h1>
          <p>Manage your services and connect with clients</p>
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
                  </div>
                </div>
              ))}
            </div>

            <div className="overview-grid">
              <div className="overview-card">
                <h2>Recent Activity</h2>
                <div className="activity-list">
                  <div className="activity-item">
                    <span className="activity-icon">🎉</span>
                    <div>
                      <p><strong>New booking</strong> from Alice Cooper</p>
                      <span className="activity-time">3 hours ago</span>
                    </div>
                  </div>
                  <div className="activity-item">
                    <span className="activity-icon">✅</span>
                    <div>
                      <p><strong>Job completed</strong> for Bob Martin</p>
                      <span className="activity-time">1 day ago</span>
                    </div>
                  </div>
                  <div className="activity-item">
                    <span className="activity-icon">⭐</span>
                    <div>
                      <p><strong>5-star review</strong> received</p>
                      <span className="activity-time">2 days ago</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="overview-card">
                <h2>Upcoming Deadlines</h2>
                <div className="deadline-list">
                  {jobs.filter(j => j.status !== 'completed').slice(0, 3).map(job => (
                    <div key={job.id} className="deadline-item">
                      <div>
                        <p><strong>{job.title}</strong></p>
                        <p className="deadline-client">{job.client}</p>
                      </div>
                      <span className="deadline-date">{job.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'jobs' && (
          <div className="management-section">
            <div className="section-header">
              <h2>Active Jobs</h2>
            </div>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Service</th>
                    <th>Deadline</th>
                    <th>Budget</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {activeJobs.map(job => (
                    <tr key={job.id}>
                      <td>{job.client}</td>
                      <td>{job.title}</td>
                      <td>{job.date}</td>
                      <td><strong>{job.payment}</strong></td>
                      <td>
                        <span className={`status-badge ${job.status.toLowerCase().replace(' ', '-')}`}>
                          {job.status}
                        </span>
                      </td>
                      <td>
                        <button className="action-btn primary" onClick={() => handleCompleteJob(job.id)}>Complete</button>
                        <button className="action-btn secondary" onClick={() => alert(`Job Details:\n\nTitle: ${job.title}\nClient: ${job.client}\nDate: ${job.date}\nPayment: ${job.payment}\nStatus: ${job.status}`)}>View Details</button>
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
              <h2>My Services</h2>
              <button className="primary-btn" onClick={() => {
                const serviceName = prompt('Enter service name:');
                if (serviceName) alert(`New service "${serviceName}" will be added to your profile`);
              }}>+ Add New Service</button>
            </div>
            <div className="services-grid">
              {services.map(service => (
                <div key={service.id} className="service-card">
                  <div className="service-header">
                    <h3>{service.name}</h3>
                    <span className={`status-badge ${service.active ? 'active' : 'inactive'}`}>{service.active ? 'Active' : 'Inactive'}</span>
                  </div>
                  <p className="service-description">Provided by {service.provider}</p>
                  <div className="service-info">
                    <span className="service-price">Professional Service</span>
                  </div>
                  <div className="service-actions">
                    <button className="action-btn" onClick={() => handleToggleService(service.id)}>
                      {service.active ? 'Deactivate' : 'Activate'}
                    </button>
                    <button className="action-btn secondary" onClick={() => {
                      const newName = prompt(`Edit service name:`, service.name);
                      if (newName) alert(`Service updated to: ${newName}`);
                    }}>Edit</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="management-section">
            <h2>Professional Profile</h2>
            <div className="profile-container">
              <div className="profile-section">
                <h3>Basic Information</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" id="proName" defaultValue="John Professional" />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" id="proEmail" defaultValue="pro@platform.com" />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input type="tel" id="proPhone" defaultValue="+1 234 567 8900" />
                  </div>
                  <div className="form-group">
                    <label>Location</label>
                    <input type="text" id="proLocation" defaultValue="New York, USA" />
                  </div>
                </div>
              </div>

              <div className="profile-section">
                <h3>Professional Details</h3>
                <div className="form-group">
                  <label>Title</label>
                  <input type="text" id="proTitle" defaultValue="Full Stack Developer" />
                </div>
                <div className="form-group">
                  <label>Bio</label>
                  <textarea rows="4" id="proBio" defaultValue="Experienced full-stack developer with 8+ years of experience building web applications."></textarea>
                </div>
                <div className="form-group">
                  <label>Skills (comma-separated)</label>
                  <input type="text" id="proSkills" defaultValue="React, Node.js, Python, AWS, Docker" />
                </div>
              </div>

              <div className="profile-section">
                <h3>Availability</h3>
                <div className="form-group">
                  <label>Hourly Rate</label>
                  <input type="text" id="proRate" defaultValue="$50/hour" />
                </div>
                <div className="form-group">
                  <label className="checkbox-label">
                    <input type="checkbox" id="proAvailable" defaultChecked />
                    <span>Available for new projects</span>
                  </label>
                </div>
              </div>

              <button className="primary-btn" onClick={() => {
                const name = document.getElementById('proName')?.value;
                const email = document.getElementById('proEmail')?.value;
                const title = document.getElementById('proTitle')?.value;
                const skills = document.getElementById('proSkills')?.value;
                const rate = document.getElementById('proRate')?.value;
                alert(`Profile Updated Successfully!\n\nName: ${name}\nEmail: ${email}\nTitle: ${title}\nSkills: ${skills}\nRate: ${rate}`);
              }}>Save Changes</button>
            </div>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="management-section">
            <h2>Messages</h2>
            <div className="messages-container">
              {messages.map(msg => (
                <div key={msg.id} className={`message-card ${msg.unread ? 'unread' : ''}`}>
                  <div className="message-avatar">{msg.from.charAt(0)}</div>
                  <div className="message-content">
                    <div className="message-header">
                      <strong>{msg.from}</strong>
                      <span className="message-time">{msg.time}</span>
                    </div>
                    <p className="message-text">{msg.message}</p>
                    <button className="action-btn" onClick={() => {
                      const reply = prompt(`Reply to ${msg.from}:`);
                      if (reply) {
                        alert(`Reply sent: ${reply}`);
                        handleMarkAsRead(msg.id);
                      }
                    }}>Reply</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfessionalDashboard;
