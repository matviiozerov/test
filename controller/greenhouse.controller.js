const Greenhouse = require('../model/greenhouse.model');

exports.findAll = (req, res) => {
  Greenhouse.getAll((err, data) => {
    if (err) res.status(500).send({ error: true, message: "Помилка при отриманні теплиць." });
    else res.send({ error: false, data: data });
  });
};

exports.findById = (req, res) => {
  Greenhouse.findById(req.params.id, (err, data) => {
    if (err) {
      if (err.kind === "not_found") res.status(404).send({ error: true, message: "Теплицю не знайдено." });
      else res.status(500).send({ error: true, message: "Помилка при пошуку теплиці." });
    } else res.send({ error: false, data: data });
  });
};

exports.create = (req, res) => {
  if (!req.body.GreenhouseName) return res.status(400).send({ error: true, message: "Назва теплиці обов'язкова!" });
  
  Greenhouse.create(new Greenhouse(req.body), (err, data) => {
    if (err) res.status(500).send({ error: true, message: "Помилка при створенні теплиці." });
    else res.send({ error: false, message: "Теплицю успішно додано!", data: data });
  });
};

exports.update = (req, res) => {
  if (!req.body.GreenhouseName) return res.status(400).send({ error: true, message: "Назва теплиці обов'язкова для оновлення!" });

  Greenhouse.updateById(req.params.id, new Greenhouse(req.body), (err, data) => {
    if (err) {
      if (err.kind === "not_found") res.status(404).send({ error: true, message: "Теплицю не знайдено." });
      else res.status(500).send({ error: true, message: "Помилка при оновленні." });
    } else res.send({ error: false, message: "Теплицю оновлено!", data: data });
  });
};

exports.delete = (req, res) => {
  Greenhouse.remove(req.params.id, (err) => {
    if (err) {
      if (err.kind === "not_found") res.status(404).send({ error: true, message: "Теплицю не знайдено." });
      else res.status(500).send({ error: true, message: "Помилка при видаленні." });
    } else res.send({ error: false, message: "Теплицю успішно видалено!" });
  });
};