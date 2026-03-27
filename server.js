const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// KẾT NỐI MYSQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "web_esports"
});

db.connect(err => {
  if (err) {
    console.log("Lỗi kết nối MySQL");
  } else {
    console.log("Kết nối MySQL thành công");
  }
});

// API TEST
app.get("/", (req, res) => {
  res.send("Server + MySQL OK!");
});
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM users WHERE username = ? AND password = ?";
  
  db.query(sql, [username, password], (err, result) => {
    if (err) {
      return res.json({ success: false });
    }

    if (result.length > 0) {
      res.json({
        success: true,
        user: result[0]
      });
    } else {
      res.json({
        success: false,
        message: "Sai tài khoản hoặc mật khẩu"
      });
    }
  });
});
app.listen(3000, () => {
  console.log("Server chạy ở http://localhost:3000");
});