const Seed = require('../model/seed.model');

// 1. Метод: отримання всіх записів
exports.findAll = (req, res) => {
  Seed.getAll((err, data) => {
    if (err) {
      res.status(500).send({ error: true, message: err.message || "Помилка при отриманні даних." });
    } else {
      res.send({ error: false, data: data });
    }
  });
};

// 2. Метод: пошук за ID
exports.findById = (req, res) => {
  Seed.findById(req.params.id, (err, data) => {
    if (err) {
      if (err.kind === "not_found") {
        res.status(404).send({ error: true, message: `Насіння з ID ${req.params.id} не знайдено.` });
      } else {
        res.status(500).send({ error: true, message: "Помилка при пошуку запису." });
      }
    } else {
      res.send({ error: false, data: data });
    }
  });
};

// 3. Метод: створення нового запису
exports.create = (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).send({ error: true, message: "Дані для створення не можуть бути порожніми!" });
  }

  const newSeed = new Seed(req.body);

  Seed.create(newSeed, (err, data) => {
    if (err) {
      res.status(500).send({ error: true, message: err.message || "Помилка при створенні." });
    } else {
      res.send({ error: false, message: "Запис успішно додано!", data: data });
    }
  });
};

// 4. Метод: оновлення запису
exports.update = (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).send({ error: true, message: "Дані для оновлення не можуть бути порожніми!" });
  }

  Seed.updateById(req.params.id, new Seed(req.body), (err, data) => {
    if (err) {
      if (err.kind === "not_found") {
        res.status(404).send({ error: true, message: `Насіння з ID ${req.params.id} не знайдено.` });
      } else {
        res.status(500).send({ error: true, message: "Помилка при оновленні запису." });
      }
    } else {
      res.send({ error: false, message: "Запис успішно оновлено!", data: data });
    }
  });
};

// 5. Метод: видалення запису
exports.delete = (req, res) => {
  Seed.remove(req.params.id, (err, data) => {
    if (err) {
      if (err.kind === "not_found") {
        res.status(404).send({ error: true, message: `Насіння з ID ${req.params.id} не знайдено.` });
      } else {
        res.status(500).send({ error: true, message: "Помилка при видаленні запису." });
      }
    } else {
      res.send({ error: false, message: "Запис успішно видалено!" });
    }
  });
};