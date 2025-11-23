const Agendamentos = require("../models/Agendamentos");

exports.criarAgendamento = async (req, res) => {
  try {
    const {
      conversation,
      customerName,
      phone,
      company,
      address,
      date,
      timeSlot,
      service,
      notes
    } = req.body;

    // 🎯 Validação obrigatória
    if (!customerName || !phone || !address || !date || !timeSlot || !service) {
      return res.status(400).json({
        success: false,
        message: "Campos obrigatórios não informados."
      });
    }

    // 🎯 Cria agendamento
    const novo = await Agendamentos.create({
      conversation,
      customerName,
      phone,
      company,
      address,
      date,
      timeSlot,
      service,
      notes
    });

    return res.status(201).json({
      success: true,
      message: "Agendamento criado com sucesso.",
      data: novo
    });

  } catch (error) {
    console.error("Erro ao criar agendamento:", error);
    return res.status(500).json({
      success: false,
      message: "Erro interno ao criar agendamento."
    });
  }
};
