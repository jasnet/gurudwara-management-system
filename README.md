# Gurudwara Management System

A full-stack web application for managing Gurudwara activities, events, and community engagement. Built with Angular (frontend) and Node.js/Express (backend) with MongoDB database.

## 🏛️ Features

### 🏠 Public Features
- **Home Page**: Welcome page with Gurudwara information, daily schedule, services, and contact details
- **Events Listing**: View upcoming events with registration functionality
- **Contact Form**: Send messages to Gurudwara administration
- **Event Registration**: Register for specific events with capacity management
- **Responsive Design**: Works on desktop, tablet, and mobile devices

### 👨‍💼 Admin Features
- **Admin Dashboard**: Comprehensive management interface
- **Event Management**: Create, edit, delete, and view all events
- **Contact Management**: View and manage contact messages
- **User Authentication**: Secure admin login system
- **Event Analytics**: View registration counts and participant details

## 🛠️ Technology Stack

### Frontend
- **Angular 17+** with TypeScript
- **Angular Router** for navigation
- **Reactive Forms** for form handling
- **CSS3** with responsive design
- **HTTP Client** for API communication

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Express Validator** for input validation
- **CORS** for cross-origin requests

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your macOS system:

1. **Node.js** (v18 or higher)
   ```bash
   # Install using Homebrew
   brew install node
   
   # Or download from https://nodejs.org/
   ```

2. **MongoDB** (v6 or higher)
   ```bash
   # Install using Homebrew
   brew tap mongodb/brew
   brew install mongodb-community
   
   # Start MongoDB service
   brew services start mongodb/brew/mongodb-community
   ```

3. **Angular CLI** (v17 or higher)
   ```bash
   npm install -g @angular/cli
   ```

4. **Git** (for cloning the repository)
   ```bash
   brew install git
   ```

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
cd /Users/$(whoami)
git clone <repository-url>
cd gurudwara-management
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

Create environment variables (optional - defaults are provided):
```bash
# Copy and modify the .env file if needed
cp .env .env.local
```

The default configuration uses:
- Port: 3000
- MongoDB URI: mongodb://localhost:27017/gurudwara_management
- JWT Secret: your-super-secret-jwt-key-change-this-in-production

### 3. Frontend Setup

Navigate to the frontend directory and install dependencies:
```bash
cd ../frontend
npm install
```

### 4. Database Setup

Seed the database with sample data:
```bash
cd ../backend
node seed.js
```

This will create:
- 5 sample events
- 3 sample contact messages  
- 1 admin user (username: `admin`, password: `admin123`)

## 🏃‍♂️ Running the Application

### Start the Backend Server
```bash
cd backend
npm start
# Or for development with auto-restart:
npm run dev
```
The backend will run on http://localhost:3000

### Start the Frontend Application
```bash
cd frontend
ng serve
# Or specify port:
ng serve --port 4200
```
The frontend will run on http://localhost:4200

## 📱 Application Usage

### Public Access
1. **Home Page**: Visit http://localhost:4200 to see the welcome page
2. **View Events**: Navigate to "Events" to see upcoming events
3. **Register for Events**: Click "Register Now" on any event to sign up
4. **Contact Us**: Use the contact form to send messages to administrators

### Admin Access
1. **Login**: Navigate to "Login" page
2. **Credentials**: 
   - Username: `admin`
   - Password: `admin123`
3. **Dashboard**: Access admin features for managing events and contacts

## 🧪 Testing the Application

### Test Event Registration
1. Go to the Events page
2. Click "Register Now" on any event
3. Fill out the registration form
4. Check the admin dashboard to see the registration

### Test Contact Form
1. Go to the Contact page
2. Fill out the contact form with your details
3. Submit the form
4. Check the admin dashboard under "Contact Messages"

### Test Admin Functions
1. Login as admin
2. Create a new event
3. Edit existing events
4. Mark contact messages as read
5. View event registration details

## 🗂️ Project Structure

```
gurudwara-management/
├── backend/                 # Node.js/Express backend
│   ├── models/             # MongoDB schemas
│   │   ├── Event.js
│   │   ├── Contact.js
│   │   └── Admin.js
│   ├── routes/             # API routes
│   │   ├── events.js
│   │   ├── contacts.js
│   │   └── auth.js
│   ├── server.js          # Main server file
│   ├── seed.js            # Database seeding script
│   ├── package.json
│   └── .env               # Environment variables
├── frontend/               # Angular frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/ # Angular components
│   │   │   │   ├── home/
│   │   │   │   ├── events/
│   │   │   │   ├── contact/
│   │   │   │   ├── admin/
│   │   │   │   └── login/
│   │   │   ├── services/   # Angular services
│   │   │   │   ├── api.ts
│   │   │   │   └── auth.ts
│   │   │   ├── app.routes.ts
│   │   │   └── app.config.ts
│   │   └── styles.css      # Global styles
│   └── package.json
└── README.md              # This file
```

## 🔧 API Endpoints

### Public Endpoints
- `GET /api/events` - Get all active events
- `GET /api/events/:id` - Get single event
- `POST /api/events/:id/register` - Register for event
- `POST /api/contacts` - Submit contact form
- `GET /api/health` - Health check

### Protected Endpoints (Admin only)
- `POST /api/auth/login` - Admin login
- `GET /api/admin/events` - Get all events (including inactive)
- `POST /api/events` - Create new event
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event
- `GET /api/admin/contacts` - Get all contact messages
- `PUT /api/contacts/:id/read` - Mark contact as read

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Input validation and sanitization
- CORS protection
- Admin-only protected routes

## 🎨 Responsive Design

The application is fully responsive and tested on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (up to 767px)

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
brew services list | grep mongodb

# Start MongoDB if not running
brew services start mongodb/brew/mongodb-community
```

### Port Already in Use
```bash
# Check what's using port 3000
lsof -i :3000

# Kill the process if needed
kill -9 <PID>
```

### Angular Build Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support or questions, please contact:
- Email: info@gurudwara.org
- Phone: (555) 123-4567

---

**Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh!** 🙏
