# Express-math-game-2

🧮 Bitcoin Math Quiz

A full-stack math quiz game built with Node.js, Express.js, MongoDB, Bootstrap 5, HTML5, CSS3, and JavaScript. Players solve math questions, earn points, convert points into satoshis, and request Bitcoin withdrawals.

«Note: The current project is intended for learning and development. Before enabling real Bitcoin payouts, ensure all game logic and reward calculations are performed securely on the server.»

---

Features

- User Registration
- User Login
- JWT Authentication
- Password Encryption (bcrypt)
- Addition Quiz Game
- Timer
- Score Tracking
- Combo & Streak Bonuses
- XP & Levels
- Achievements
- Daily Rewards
- Leaderboard
- Wallet Management
- Withdrawal Requests
- Withdrawal History
- Admin Dashboard
- MongoDB Database

---

Technologies

Frontend

- HTML5
- CSS3
- Bootstrap 5
- JavaScript

Backend

- Node.js
- Express.js

Database

- MongoDB Atlas
- Mongoose

Authentication

- JWT
- bcrypt

---

Project Structure

bitcoin-math-quiz/

server.js
package.json
.env

models/
    User.js
    Withdrawal.js

routes/
    auth.js
    quiz.js
    wallet.js
    leaderboard.js
    admin.js

middleware/
    auth.js
    admin.js

views/
    index.ejs
    login.ejs
    register.ejs
    dashboard.ejs
    play.ejs
    wallet.ejs
    history.ejs
    leaderboard.ejs
    admin.ejs

public/
    css/
    js/
    images/
    sounds/

---

Installation

Clone the repository.

git clone <repository-url>

cd bitcoin-math-quiz

Install dependencies.

npm install

---

Required Packages

npm install express
npm install mongoose
npm install dotenv
npm install bcrypt
npm install jsonwebtoken
npm install cookie-parser
npm install express-validator
npm install express-session
npm install multer
npm install uuid
npm install bootstrap

---

Environment Variables

Create a ".env" file.

PORT=3000

JWT_SECRET=ReplaceWithYourSecretKey

MONGODB_URI=your_mongodb_connection_string

POINTS_PER_SAT=100

MINIMUM_WITHDRAWAL=500

MAXIMUM_WITHDRAWAL=100000

---

Start the Application

Development

npm run dev

Production

npm start

---

Game Rules

- Solve addition questions before the timer ends.
- Earn 10 points for each correct answer.
- Build streaks to increase your score.
- Every 100 points equals 1 satoshi (configurable).

---

Wallet

Players can:

- Save a Bitcoin address
- Save a Lightning wallet type
- View satoshi balance
- Request withdrawals
- View withdrawal history

---

Admin Features

- View users
- View leaderboard
- View withdrawal requests
- Approve or reject withdrawals
- View player statistics

---

Security

- Password hashing with bcrypt
- JWT authentication
- Protected routes
- Server-side answer validation
- Withdrawal limits
- Input validation

---

Future Improvements

- Lightning Network payouts
- BTCPay Server integration
- Email verification
- Password reset
- Two-factor authentication
- Progressive Web App (PWA)
- Push notifications
- Tournament mode
- Referral system
- Achievement badges
- Multiplayer mode
- Docker support

---

API Endpoints

Authentication

- POST "/register"
- POST "/login"

Quiz

- GET "/play"
- GET "/api/question"
- POST "/api/answer"

Wallet

- GET "/wallet"
- POST "/wallet"
- POST "/withdraw"
- GET "/history"

Leaderboard

- GET "/leaderboard"

Admin

- GET "/admin"

---

License

This project is provided for educational purposes. If you plan to offer real Bitcoin rewards or withdrawals, review the legal, regulatory, tax, and financial requirements that apply in the countries where your service will operate.

---

Author

Developed by Lona Matshingana using Node.js, Express.js, MongoDB, Bootstrap 5, HTML5, CSS3, and JavaScript.As you continue building, you can expand this README with screenshots, API documentation, deployment instructions, and a changelog.
