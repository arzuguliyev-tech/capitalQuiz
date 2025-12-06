# 🌍 Capital Quiz  
A full-stack quiz application that tests users on world capitals.  
Built with **Node.js, Express, EJS, and vanilla JavaScript**.

---

## 🚀 Features
- Displays a **random country** and asks the user to guess its capital  
- **Real-time validation** of user input  
- **Score tracking**  
- **Game Over alert** when the answer is wrong  
- Clean separation of:
  - Backend logic (Node.js / Express)
  - UI rendering (EJS)
  - Client-side DOM control (`main.js`)
- Secure data passing from server to frontend (no query params)

---

## 🧠 Tech Stack
| Layer      | Technology                  |
|------------|------------------------------|
| Backend    | Node.js, Express             |
| Frontend   | EJS (Server-Side Rendering)  |
| Client JS  | Vanilla JavaScript           |
| Database   | PostgreSQL (optional)        |

---

## 📂 Project Structure
```
capitalQuiz/
│
├── index.js          # Express server
├── views/
│   └── index.ejs     # Quiz UI (SSR)
├── public/
│   └── js/
│       └── main.js   # Client-side logic
└── README.md
```

---

## 🕹 How It Works
1. Backend selects a random country  
2. User enters the capital  
3. If correct → score increases and a new question appears  
4. If wrong → score resets and a **GAME OVER** message is shown  
5. UI state (wrong/correct) is securely passed to `main.js` using embedded JSON  

---

## ▶️ Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start the server
```bash
node index.js
```

### 3. Open in browser
```
http://localhost:3000
```

---

## 🔮 Future Improvements
- Add difficulty levels  
- Add lives (heart system)  
- Add animations for right/wrong answers  
- Use a real API or database for more countries  
- Add leaderboard support  

---

## 🤝 Contributing
Pull requests are welcome!

---

## 📄 License
This project is open-source and available under the MIT License.
