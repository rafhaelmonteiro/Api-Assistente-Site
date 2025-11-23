const { callLangflow } = require("../services/langflowService");

exports.chat = async (req, res) => {
  try {
    const { message, sessionId } = req.body;

    if (!message)
      return res.status(400).json({ success: false, message: "Mensagem não informada." });

    const reply = await callLangflow(message, sessionId);

    return res.json({ success: true, reply });

  } catch (error) {
    console.error("Erro no chatController:", error);
    return res.status(500).json({
      success: false,
      message: "Erro interno no processamento da mensagem."
    });
  }
};
