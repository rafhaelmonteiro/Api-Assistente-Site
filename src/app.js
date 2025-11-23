require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const whatsappRoutes = require("./routes/whatsappRoutes");
const chatRoutes = require("./routes/chatRoutes");
const agendamentosRoutes = require("./routes/agendamentosRoutes");

const app = express();

// CORS seguro
app.use(cors({
  origin: "*",
  methods: "GET,POST"
}));

app.use(express.json());

// MongoDB
connectDB();

// Rotas
app.use("/whatsapp", whatsappRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/agendamentos", agendamentosRoutes);

app.get("/", (req, res) => {
  res.send("✅ API Assistente LLM ativa");
});

module.exports = app;
