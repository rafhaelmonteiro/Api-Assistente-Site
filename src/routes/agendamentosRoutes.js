const express = require("express");
const router = express.Router();
const { criarAgendamento } = require("../controllers/agendamentosController");

router.post("/", criarAgendamento);

module.exports = router;
