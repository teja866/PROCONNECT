# ProConnect - Professional Services Platform

A comprehensive web application that connects users with professionals for various services. The platform features role-based authentication and separate portals for different user types.

## Features

### 🔐 Authentication
- Login page with role-based authentication
- Four user roles: Admin, Professional, User, and Customer Support
- Protected routes based on user roles
- Persistent login using localStorage

### 👤 User Roles & Portals

#### 1. **Admin Portal**
- Platform statistics and analytics dashboard
- User management (view, edit, delete users)
- Service listings management
- Platform settings configuration
- Role-based access control
- Commission and notification settings

#### 2. **Professional Portal**
- Personal dashboard with job statistics
- Active jobs management
- Service listings (create, edit, manage)
- Profile management with skills and availability
- Client messaging system
- Revenue tracking and ratings

#### 3. **User Portal**
- Search and filter professionals by category and skills
- Browse professional profiles with ratings
- Hire professionals for services
- Track active and completed hires
- Favorite professionals list
- Messaging system
- Leave reviews and feedback

#### 4. **Customer Support Portal**
- Support ticket management system
- User inquiry handling
- Knowledge base management
- Performance reports and analytics
- Common issues tracking
- Quick response tools

## Tech Stack

- **Frontend Framework:** React 18
- **Routing:** React Router DOM v6
- **Styling:** Pure CSS (No Tailwind CSS)
- **Build Tool:** Vite
- **State Management:** React Context API

## Demo Credentials

Use these credentials to test different user roles:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@platform.com | password123 |
| Professional | pro@platform.com | password123 |
| User | user@platform.com | password123 |
| Support | support@platform.com | password123 |

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## Project Structure

```
ps_18/
├── src/
│   ├── components/
│   │   └── ProtectedRoute.jsx       # Route protection component
│   ├── context/
│   │   └── AuthContext.jsx          # Authentication context
│   ├── pages/
│   │   ├── Admin/
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── AdminDashboard.css
│   │   ├── Professional/
│   │   │   ├── ProfessionalDashboard.jsx
│   │   │   └── ProfessionalDashboard.css
│   │   ├── User/
│   │   │   ├── UserDashboard.jsx
│   │   │   └── UserDashboard.css
│   │   ├── Support/
│   │   │   ├── SupportDashboard.jsx
│   │   │   └── SupportDashboard.css
│   │   ├── Login.jsx
│   │   └── Login.css
│   ├── App.jsx                      # Main app with routing
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Key Features by Portal

### Admin Dashboard
- **Statistics Cards:** Total users, professionals, services, revenue
- **User Management:** Complete CRUD operations
- **Service Management:** Add, edit, delete service categories
- **Platform Settings:** Configure commission rates, email notifications, security settings

### Professional Dashboard
- **Active Jobs:** View and manage ongoing projects
- **Service Listings:** Create and manage service offerings
- **Profile Management:** Update bio, skills, rates, availability
- **Client Communication:** Integrated messaging system
- **Performance Metrics:** Track bookings, revenue, ratings

### User Dashboard
- **Professional Search:** Advanced filtering by category and skills
- **Service Browser:** View detailed professional profiles
- **Hire Management:** Track hiring history and status
- **Favorites:** Save preferred professionals
- **Reviews:** Provide feedback on completed services

### Support Dashboard
- **Ticket System:** Manage support tickets with priority levels
- **User Inquiries:** Quick response to user questions
- **Knowledge Base:** Create and manage help articles
- **Reports:** View performance metrics and analytics
- **Issue Tracking:** Monitor common problems

## Design Highlights

- **Modern UI:** Clean, professional design with gradient accents
- **Responsive Layout:** Sidebar navigation with content area
- **Color-Coded Portals:** Each role has unique color theme
  - Admin: Dark blue gradient
  - Professional: Blue gradient
  - User: Green gradient
  - Support: Orange gradient
- **Interactive Elements:** Hover effects, smooth transitions
- **Status Badges:** Visual indicators for different states
- **Card-Based Layouts:** Organized information display

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Real backend API integration
- Payment gateway integration
- Real-time chat functionality
- File upload for profiles
- Advanced analytics and reporting
- Email notifications
- Mobile responsive design improvements
- Dark mode support

## License

This project is created for educational purposes.

## Author

Created for FEDF-PS18 problem statement - Professional Services Platform

---

**Note:** This is a frontend-only implementation with mock authentication. In a production environment, integrate with a proper backend API with secure authentication and database.
