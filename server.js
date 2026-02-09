const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server running ✅");
});

app.post("/chat", (req, res) => {
  console.log("BODY:", req.body);   // 👈 debugging

  let msg = req.body.message;
  if (!msg) return res.json({ reply: "No message received ❌" });

  msg = msg.toLowerCase();

  let reply = "Sorry 😅 mala samajla nahi";

  if (msg.includes("hello") || msg.includes("hi")) {
    reply = "Hello 😄 mi Sohan's Chatbot ahe 🤖";
  }
  else if (msg.includes("tu kon")) {
    reply = "Mi Sohan's Chatbot ahe 🤖";
  }

  res.json({ reply });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
