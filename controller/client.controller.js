const Client = require('../model/client.model');

exports.findAll = (req, res) => {
  Client.getAll((err, data) => {
    if (err) res.status(500).send({ error: true, message: "Помилка при отриманні клієнтів." });
    else res.send({ error: false, data: data });
  });
};

exports.findById = (req, res) => {
  Client.findById(req.params.id, (err, data) => {
    if (err) {
      if (err.kind === "not_found") res.status(404).send({ error: true, message: "Клієнта не знайдено." });
      else res.status(500).send({ error: true, message: "Помилка при пошуку клієнта." });
    } else res.send({ error: false, data: data });
  });
};

exports.create = (req, res) => {
  if (!req.body.ClientName) return res.status(400).send({ error: true, message: "ПІБ клієнта обов'язкове!" });

  Client.create(new Client(req.body), (err, data) => {
    if (err) res.status(500).send({ error: true, message: "Помилка при створенні клієнта." });
    else res.send({ error: false, message: "Клієнта успішно додано!", data: data });
  });
};

exports.update = (req, res) => {
  if (!req.body.ClientName) return res.status(400).send({ error: true, message: "Дані для оновлення порожні!" });

  Client.updateById(req.params.id, new Client(req.body), (err, data) => {
    if (err) {
      if (err.kind === "not_found") res.status(404).send({ error: true, message: "Клієнта не знайдено." });
      else res.status(500).send({ error: true, message: "Помилка при оновленні клієнта." });
    } else res.send({ error: false, message: "Дані клієнта оновлено!", data: data });
  });
};

exports.delete = (req, res) => {
  Client.remove(req.params.id, (err) => {
    if (err) {
      if (err.kind === "not_found") res.status(404).send({ error: true, message: "Клієнта не знайдено." });
      else res.status(500).send({ error: true, message: "Помилка при видаленні." });
    } else res.send({ error: false, message: "Клієнта успішно видалено!" });
  });
};