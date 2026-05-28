const Order = require('../model/order.model');

exports.findAll = (req, res) => {
  Order.getAll((err, data) => {
    if (err) res.status(500).send({ error: true, message: "Помилка при отриманні замовлень." });
    else res.send({ error: false, data: data });
  });
};

exports.findById = (req, res) => {
  Order.findById(req.params.id, (err, data) => {
    if (err) {
      if (err.kind === "not_found") res.status(404).send({ error: true, message: "Замовлення не знайдено." });
      else res.status(500).send({ error: true, message: "Помилка при пошуку замовлення." });
    } else res.send({ error: false, data: data });
  });
};

exports.create = (req, res) => {
  if (!req.body.ClientId || !req.body.FlowerId) return res.status(400).send({ error: true, message: "ID клієнта та квітки обов'язкові!" });
  
  Order.create(new Order(req.body), (err, data) => {
    if (err) res.status(500).send({ error: true, message: "Помилка при створенні замовлення." });
    else res.send({ error: false, message: "Замовлення успішно додано!", data: data });
  });
};

exports.update = (req, res) => {
  if (!req.body.ClientId) return res.status(400).send({ error: true, message: "Дані порожні!" });

  Order.updateById(req.params.id, new Order(req.body), (err, data) => {
    if (err) {
      if (err.kind === "not_found") res.status(404).send({ error: true, message: "Замовлення не знайдено." });
      else res.status(500).send({ error: true, message: "Помилка при оновленні." });
    } else res.send({ error: false, message: "Замовлення оновлено!", data: data });
  });
};

exports.delete = (req, res) => {
  Order.remove(req.params.id, (err) => {
    if (err) {
      if (err.kind === "not_found") res.status(404).send({ error: true, message: "Замовлення не знайдено." });
      else res.status(500).send({ error: true, message: "Помилка при видаленні." });
    } else res.send({ error: false, message: "Замовлення успішно видалено!" });
  });
};