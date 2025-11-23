// src/services/langflowService.js
const axios = require("axios");

const BASE_URL = process.env.LANGFLOW_BASE_URL;
const FLOW_ID = process.env.LANGFLOW_FLOW_ID;
const API_KEY = process.env.LANGFLOW_API_KEY;

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    "x-api-key": API_KEY,
  },
});

async function callLangflow(message, sessionId = "site_user_1") {
  try {
    const resp = await client.post(`/api/v1/run/${FLOW_ID}`, {
      input_type: "chat",
      output_type: "chat",
      input_value: message,
      session_id: sessionId,
    });

    const data = resp.data;

    const text =
      data?.outputs?.[0]?.outputs?.[0]?.results?.message?.data?.text ||
      data?.outputs?.[0]?.outputs?.[0]?.results?.message?.text ||
      data?.outputs?.[0]?.messages?.[0]?.message ||
      data?.output_text ||
      "⚠️ Sem resposta do assistente.";

    return text;

  } catch (error) {
    console.error("Erro ao consultar Langflow:", error.message);

    return "⚠️ O assistente está indisponível no momento. Tente novamente.";
  }
}

module.exports = { callLangflow };
