const Planting = require('../model/planting.model');

exports.findAll = (req, res) => {
  Planting.getAll((err, data) => {
    if (err) res.status(500).send({ error: true, message: "Помилка при отриманні висадок." });
    else res.send({ error: false, data: data });
  });
};

exports.findById = (req, res) => {
  Planting.findById(req.params.id, (err, data) => {
    if (err) {
      if (err.kind === "not_found") res.status(404).send({ error: true, message: "Висадку не знайдено." });
      else res.status(500).send({ error: true, message: "Помилка при пошуку висадки." });
    } else res.send({ error: false, data: data });
  });
};

exports.create = (req, res) => {
  if (!req.body.GreenhouseId || !req.body.SeedId) return res.status(400).send({ error: true, message: "ID теплиці та насіння обов'язкові!" });
  
  Planting.create(new Planting(req.body), (err, data) => {
    if (err) res.status(500).send({ error: true, message: "Помилка при створенні висадки." });
    else res.send({ error: false, message: "Висадку успішно додано!", data: data });
  });
};

exports.update = (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) return res.status(400).send({ error: true, message: "Дані порожні!" });

  Planting.updateById(req.params.id, new Planting(req.body), (err, data) => {
    if (err) {
      if (err.kind === "not_found") res.status(404).send({ error: true, message: "Висадку не знайдено." });
      else res.status(500).send({ error: true, message: "Помилка при оновленні." });
    } else res.send({ error: false, message: "Висадку оновлено!", data: data });
  });
};

exports.delete = (req, res) => {
  Planting.remove(req.params.id, (err) => {
    if (err) {
      if (err.kind === "not_found") res.status(404).send({ error: true, message: "Висадку не знайдено." });
      else res.status(500).send({ error: true, message: "Помилка при видаленні." });
    } else res.send({ error: false, message: "Висадку успішно видалено!" });
  });
};