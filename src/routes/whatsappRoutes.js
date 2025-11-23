// src/routes/whatsappRoutes.js
const express = require("express");
const router = express.Router();

const Conversation = require("../models/Conversation");
const Message = require("../models/Message");

const { sendWhatsAppTextMessage } = require("../services/whatsappService");
const { callLangflow } = require("../services/langflowService");

// GET – verificação do webhook (Meta)
router.get("/webhook", (req, res) => {
  const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN;

  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === verifyToken) {
    console.log("✅ Webhook verificado");
    return res.status(200).send(challenge);
  }

  return res.sendStatus(403);
});

// POST – recebe mensagem
router.post("/webhook", async (req, res) => {
  try {
    const body = req.body;

    const entry = body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;
    const messageObj = value?.messages?.[0];

    if (!messageObj) {
      return res.sendStatus(200); // nada pra processar
    }

    const from = messageObj.from; // número do cliente
    const text = messageObj.text?.body || "";
    console.log("📩 Recebido do WhatsApp:", from, text);

    // 1) localizar ou criar conversa
    let conversation = await Conversation.findOne({ phone: from });
    if (!conversation) {
      conversation = await Conversation.create({ phone: from });
    } else {
      conversation.lastMessageAt = new Date();
      await conversation.save();
    }

    // 2) salvar mensagem do usuário
    await Message.create({
      conversation: conversation._id,
      from: "user",
      phone: from,
      text,
      raw: messageObj,
    });

    // 3) buscar um pouco de histórico (opcional)
    const lastMessages = await Message.find({ conversation: conversation._id })
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    const context = lastMessages
      .map((m) => `${m.from === "user" ? "Cliente" : "FastClean"}: ${m.text}`)
      .reverse();

    // 4) chamar Langflow
    const replyText = await callLangflow(text, context);

    // 5) salvar resposta do bot
    await Message.create({
      conversation: conversation._id,
      from: "bot",
      phone: from,
      text: replyText,
      raw: { source: "langflow" },
    });

    // 6) enviar no WhatsApp
    await sendWhatsAppTextMessage(from, replyText);

    res.sendStatus(200);
  } catch (err) {
    console.error("❌ Erro no webhook WhatsApp:", err);
    res.sendStatus(500);
  }
});

module.exports = router;
