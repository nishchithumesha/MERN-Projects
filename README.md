<<<<<<< HEAD
# 🔐 Password Security Analyzer

A comprehensive web application for analyzing password strength, generating strong passwords, and tracking security analysis history with real-time feedback.

## Features

✅ **Real-time Password Analysis**
- Security score calculation (0-100)
- Password strength level detection
- Entropy calculation
- Estimated crack time
- Pattern detection (sequential, repeated characters)

✅ **Attack Vulnerability Analysis**
- Dictionary attack risk assessment
- Brute force attack risk evaluation
- Pattern vulnerability detection

✅ **Smart Password Generator**
- Generate cryptographically secure passwords
- Customizable length and character sets

✅ **AI Recommendations**
- Intelligent suggestions for password improvement
- Detailed feedback on security issues

✅ **User Authentication**
- Secure signup and login system
- JWT token-based authentication
- Password hashing with bcryptjs

✅ **Analysis History**
- Track last 10 password analyses
- View scores and timestamps
- Local storage persistence

✅ **Export Features**
- Download security reports (PDF format)
- Export analysis history as CSV

## Tech Stack

### Frontend
- HTML5
- CSS3 (Responsive Design)
- Vanilla JavaScript (ES6+)
- Local Storage for persistence

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally on port 27017)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file in the backend directory:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/passwordSecurityDB
JWT_SECRET=your_secret_key_here
```

### Frontend Setup

No installation needed! The frontend runs in the browser.

## Running the Application

### Start Backend Server

```bash
cd backend
npm run dev
```

The server will start on `http://localhost:5000`

### Open Frontend

Open your browser and navigate to:
```
file:///path/to/Password-checker/frontend/index.html
```

Or use a local server:
```bash
cd frontend
python -m http.server 8000
# Then visit http://localhost:8000
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login to account

### User Profile
- `GET /api/auth/profile` - Get user profile (requires token)
- `POST /api/auth/score` - Save password analysis score

## Usage

### 1. Sign Up
- Click "Sign up here" on the login page
- Enter username, email, and password
- Account will be created and you'll be redirected to login

### 2. Login
- Enter your email and password
- Click "Login"
- You'll be redirected to the password analyzer

### 3. Analyze Password
- Enter any password in the input field
- Real-time analysis will display:
  - Security score
  - Strength level
  - Entropy value
  - Estimated crack time
  - Attack vulnerabilities
  - Detailed feedback

### 4. Generate Password
- Click "🎲 Generate Strong Password"
- A secure 16-character password will be generated
- Analysis will run automatically

### 5. Export Report
- Click "📄 Export Security Report"
- A text file with your analysis will be downloaded

## Security Features

🔒 **Password Security**
- Passwords are never sent to server during analysis
- Only analysis scores are stored
- Real-time local processing

🔐 **Authentication**
- JWT tokens for secure sessions
- Password hashing with bcryptjs
- Email validation

📊 **Data Privacy**
- User passwords never stored in history
- Only masked passwords displayed in history
- Local storage for analysis data

## File Structure

```
Password-checker/
├── backend/
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── signup.html
│   ├── style.css
│   ├── auth.js
│   ├── script.js
│   └── chart.js
└── README.md
```

## Contributing

Feel free to fork this project and submit pull requests for any improvements!

## License

MIT License - feel free to use this project for personal or commercial use.

## Support

For issues or questions, please open an issue on the repository.

---

**Made with ❤️ for better password security**
