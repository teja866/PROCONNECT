import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './SupportDashboard.css';

const SupportDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('tickets');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const stats = [
    { title: 'Open Tickets', value: '23', icon: '🎫' },
    { title: 'Resolved Today', value: '15', icon: '✅' },
    { title: 'Avg Response Time', value: '2.5h', icon: '⏱️' },
    { title: 'Satisfaction', value: '4.8', icon: '⭐' }
  ];

  const tickets = [
    { id: 1001, user: 'Alice Cooper', subject: 'Payment Issue', priority: 'High', status: 'Open', time: '10 min ago' },
    { id: 1002, user: 'Bob Martin', subject: 'Profile Update Problem', priority: 'Medium', status: 'In Progress', time: '1 hour ago' },
    { id: 1003, user: 'Carol White', subject: 'Service Not Available', priority: 'Low', status: 'Open', time: '2 hours ago' },
    { id: 1004, user: 'David Lee', subject: 'Cannot Hire Professional', priority: 'High', status: 'Open', time: '3 hours ago' },
    { id: 1005, user: 'Emma Wilson', subject: 'Account Verification', priority: 'Medium', status: 'Resolved', time: '5 hours ago' }
  ];

  const recentActivity = [
    { action: 'Ticket #1005 resolved', user: 'Emma Wilson', time: '5 min ago' },
    { action: 'New ticket created', user: 'Alice Cooper', time: '10 min ago' },
    { action: 'Ticket #1002 updated', user: 'Bob Martin', time: '1 hour ago' },
    { action: 'Ticket #1003 assigned', user: 'Support Team', time: '2 hours ago' }
  ];

  const commonIssues = [
    { issue: 'Payment Problems', count: 45 },
    { issue: 'Account Access', count: 32 },
    { issue: 'Service Booking', count: 28 },
    { issue: 'Profile Issues', count: 21 },
    { issue: 'Technical Bugs', count: 15 }
  ];

  return (
    <div className="support-dashboard">
      <div className="support-sidebar">
        <div className="sidebar-header">
          <h2>ProConnect</h2>
          <p>Support Panel</p>
        </div>
        <nav className="sidebar-nav">
          <button 
            className={activeTab === 'tickets' ? 'active' : ''} 
            onClick={() => setActiveTab('tickets')}
          >
            🎫 Support Tickets
          </button>
          <button 
            className={activeTab === 'overview' ? 'active' : ''} 
            onClick={() => setActiveTab('overview')}
          >
            📊 Overview
          </button>
          <button 
            className={activeTab === 'knowledge' ? 'active' : ''} 
            onClick={() => setActiveTab('knowledge')}
          >
            📚 Knowledge Base
          </button>
          <button 
            className={activeTab === 'users' ? 'active' : ''} 
            onClick={() => setActiveTab('users')}
          >
            👥 User Inquiries
          </button>
          <button 
            className={activeTab === 'reports' ? 'active' : ''} 
            onClick={() => setActiveTab('reports')}
          >
            📈 Reports
          </button>
        </nav>
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">S</div>
            <div>
              <div className="user-name">{user?.name}</div>
              <div className="user-role">{user?.role}</div>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="support-content">
        <div className="content-header">
          <h1>Support Dashboard</h1>
          <p>Helping users have a smooth experience</p>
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
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="activity-item">
                      <div>
                        <p><strong>{activity.action}</strong></p>
                        <p className="activity-user">{activity.user}</p>
                      </div>
                      <span className="activity-time">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="overview-card">
                <h2>Common Issues</h2>
                <div className="issues-list">
                  {commonIssues.map((item, index) => (
                    <div key={index} className="issue-item">
                      <span className="issue-name">{item.issue}</span>
                      <span className="issue-count">{item.count} cases</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'tickets' && (
          <div className="management-section">
            <div className="section-header">
              <h2>Support Tickets</h2>
              <div className="filters">
                <select className="filter-select">
                  <option>All Status</option>
                  <option>Open</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </select>
                <select className="filter-select">
                  <option>All Priority</option>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
            </div>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Ticket ID</th>
                    <th>User</th>
                    <th>Subject</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Time</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tickets.map(ticket => (
                    <tr key={ticket.id}>
                      <td><strong>#{ticket.id}</strong></td>
                      <td>{ticket.user}</td>
                      <td>{ticket.subject}</td>
                      <td>
                        <span className={`priority-badge ${ticket.priority.toLowerCase()}`}>
                          {ticket.priority}
                        </span>
                      </td>
                      <td>
                        <span className={`status-badge ${ticket.status.toLowerCase().replace(' ', '-')}`}>
                          {ticket.status}
                        </span>
                      </td>
                      <td>{ticket.time}</td>
                      <td>
                        <button className="action-btn" onClick={() => alert(`Ticket Details:\n\nID: #${ticket.id}\nUser: ${ticket.user}\nSubject: ${ticket.subject}\nPriority: ${ticket.priority}\nStatus: ${ticket.status}\nTime: ${ticket.time}`)}>View</button>
                        <button className="action-btn primary" onClick={() => {
                          const response = prompt(`Respond to ticket #${ticket.id} from ${ticket.user}:`);
                          if (response) alert(`Response sent to ${ticket.user}:\n${response}`);
                        }}>Respond</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'knowledge' && (
          <div className="management-section">
            <div className="section-header">
              <h2>Knowledge Base</h2>
              <button className="primary-btn" onClick={() => {
                const title = prompt('Enter article title:');
                const content = prompt('Enter article content:');
                if (title && content) alert(`New article created:\n\nTitle: ${title}\nContent: ${content}`);
              }}>+ Add Article</button>
            </div>
            <div className="knowledge-grid">
              <div className="knowledge-card">
                <div className="knowledge-icon">📝</div>
                <h3>Getting Started Guide</h3>
                <p>Help users understand how to use the platform</p>
                <div className="knowledge-meta">
                  <span>45 views</span>
                  <button className="action-btn" onClick={() => {
                    const newTitle = prompt('Edit article title:', 'Getting Started Guide');
                    if (newTitle) alert(`Article updated to: ${newTitle}`);
                  }}>Edit</button>
                </div>
              </div>
              <div className="knowledge-card">
                <div className="knowledge-icon">💳</div>
                <h3>Payment Instructions</h3>
                <p>Guide for processing payments and refunds</p>
                <div className="knowledge-meta">
                  <span>78 views</span>
                  <button className="action-btn" onClick={() => {
                    const newTitle = prompt('Edit article title:', 'Payment Instructions');
                    if (newTitle) alert(`Article updated to: ${newTitle}`);
                  }}>Edit</button>
                </div>
              </div>
              <div className="knowledge-card">
                <div className="knowledge-icon">🔐</div>
                <h3>Account Security</h3>
                <p>Best practices for account protection</p>
                <div className="knowledge-meta">
                  <span>62 views</span>
                  <button className="action-btn" onClick={() => {
                    const newTitle = prompt('Edit article title:', 'Account Security');
                    if (newTitle) alert(`Article updated to: ${newTitle}`);
                  }}>Edit</button>
                </div>
              </div>
              <div className="knowledge-card">
                <div className="knowledge-icon">🛠️</div>
                <h3>Troubleshooting</h3>
                <p>Common issues and their solutions</p>
                <div className="knowledge-meta">
                  <span>91 views</span>
                  <button className="action-btn" onClick={() => {
                    const newTitle = prompt('Edit article title:', 'Troubleshooting');
                    if (newTitle) alert(`Article updated to: ${newTitle}`);
                  }}>Edit</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="management-section">
            <h2>User Inquiries</h2>
            <div className="search-bar">
              <input type="text" id="userSearch" placeholder="Search users..." className="search-input" />
              <button className="search-btn" onClick={() => {
                const query = document.getElementById('userSearch')?.value;
                alert(`Searching for: ${query || 'all users'}`);
              }}>Search</button>
            </div>
            <div className="inquiries-list">
              <div className="inquiry-card">
                <div className="inquiry-header">
                  <div>
                    <h3>Alice Cooper</h3>
                    <p>alice@example.com</p>
                  </div>
                  <span className="time-badge">Recent</span>
                </div>
                <p className="inquiry-message">I'm having trouble making a payment. Can you help?</p>
                <div className="inquiry-actions">
                  <button className="action-btn primary" onClick={() => {
                    const reply = prompt('Reply to Alice Cooper:');
                    if (reply) alert(`Reply sent to Alice:\n${reply}`);
                  }}>Reply</button>
                  <button className="action-btn" onClick={() => alert('Alice Cooper History:\n\n- Payment Issue (Current)\n- Profile Update (2 days ago)\n- Service Inquiry (1 week ago)')}>View History</button>
                </div>
              </div>
              <div className="inquiry-card">
                <div className="inquiry-header">
                  <div>
                    <h3>Bob Martin</h3>
                    <p>bob@example.com</p>
                  </div>
                  <span className="time-badge">1h ago</span>
                </div>
                <p className="inquiry-message">How do I update my professional profile?</p>
                <div className="inquiry-actions">
                  <button className="action-btn primary" onClick={() => {
                    const reply = prompt('Reply to Bob Martin:');
                    if (reply) alert(`Reply sent to Bob:\n${reply}`);
                  }}>Reply</button>
                  <button className="action-btn" onClick={() => alert('Bob Martin History:\n\n- Profile Update Question (Current)\n- Account Verification (3 days ago)')}>View History</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="management-section">
            <h2>Support Reports</h2>
            <div className="reports-grid">
              <div className="report-card">
                <h3>Daily Performance</h3>
                <div className="report-stat">
                  <span className="report-label">Tickets Resolved:</span>
                  <span className="report-value">15</span>
                </div>
                <div className="report-stat">
                  <span className="report-label">Avg Response Time:</span>
                  <span className="report-value">2.5 hours</span>
                </div>
                <div className="report-stat">
                  <span className="report-label">Customer Satisfaction:</span>
                  <span className="report-value">4.8/5.0</span>
                </div>
                <button className="action-btn" onClick={() => alert('Daily Performance Details:\n\nTickets Resolved: 15\nAvg Response Time: 2.5 hours\nCustomer Satisfaction: 4.8/5.0\n\nTop Issues:\n- Payment: 5\n- Profile: 4\n- Technical: 6')}>View Details</button>
              </div>
              <div className="report-card">
                <h3>Weekly Summary</h3>
                <div className="report-stat">
                  <span className="report-label">Total Tickets:</span>
                  <span className="report-value">89</span>
                </div>
                <div className="report-stat">
                  <span className="report-label">Resolved:</span>
                  <span className="report-value">76 (85%)</span>
                </div>
                <div className="report-stat">
                  <span className="report-label">Pending:</span>
                  <span className="report-value">13 (15%)</span>
                </div>
                <button className="action-btn" onClick={() => alert('Weekly Summary Details:\n\nTotal Tickets: 89\nResolved: 76 (85%)\nPending: 13 (15%)\n\nTeam Performance:\n- Excellent: 4.8/5.0\n- Response Time: Improved by 15%')}>View Details</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SupportDashboard;
