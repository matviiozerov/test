const Flower = require('../model/flower.model');

exports.findAll = (req, res) => {
  Flower.getAll((err, data) => {
    if (err) res.status(500).send({ error: true, message: "Помилка при отриманні квітів." });
    else res.send({ error: false, data: data });
  });
};

exports.findById = (req, res) => {
  Flower.findById(req.params.id, (err, data) => {
    if (err) {
      if (err.kind === "not_found") res.status(404).send({ error: true, message: "Квітку не знайдено." });
      else res.status(500).send({ error: true, message: "Помилка при пошуку квітки." });
    } else res.send({ error: false, data: data });
  });
};

exports.create = (req, res) => {
  if (!req.body.PlantingId) return res.status(400).send({ error: true, message: "ID висадки обов'язкове!" });
  
  Flower.create(new Flower(req.body), (err, data) => {
    if (err) res.status(500).send({ error: true, message: "Помилка при створенні квітки." });
    else res.send({ error: false, message: "Квітку успішно додано!", data: data });
  });
};

exports.update = (req, res) => {
  if (!req.body.PlantingId) return res.status(400).send({ error: true, message: "Дані порожні!" });

  Flower.updateById(req.params.id, new Flower(req.body), (err, data) => {
    if (err) {
      if (err.kind === "not_found") res.status(404).send({ error: true, message: "Квітку не знайдено." });
      else res.status(500).send({ error: true, message: "Помилка при оновленні." });
    } else res.send({ error: false, message: "Квітку оновлено!", data: data });
  });
};

exports.delete = (req, res) => {
  Flower.remove(req.params.id, (err) => {
    if (err) {
      if (err.kind === "not_found") res.status(404).send({ error: true, message: "Квітку не знайдено." });
      else res.status(500).send({ error: true, message: "Помилка при видаленні." });
    } else res.send({ error: false, message: "Квітку успішно видалено!" });
  });
};