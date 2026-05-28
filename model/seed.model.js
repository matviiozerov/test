const connection = require('../config/config.bd');

const Seed = function(seed) {
  this.FlowerName = seed.FlowerName;
  this.GrowthTime = seed.GrowthTime;
};

// 1. Метод: виведення всіх записів з таблиці
Seed.getAll = (result) => {
  connection.query("SELECT * FROM Seeds", (err, res) => {
    if (err) {
      console.log("Помилка:", err);
      result(null, err);
      return;
    }
    result(null, res);
  });
};

// 2. Метод: пошук за id
Seed.findById = (seedId, result) => {
  connection.query(`SELECT * FROM Seeds WHERE SeedId = ${seedId}`, (err, res) => {
    if (err) {
      console.log("Помилка:", err);
      result(err, null);
      return;
    }
    if (res.length) {
      result(null, res[0]);
      return;
    }
    result({ kind: "not_found" }, null);
  });
};

// 3. Метод: вставлення (створення)
Seed.create = (newSeed, result) => {
  connection.query("INSERT INTO Seeds SET ?", newSeed, (err, res) => {
    if (err) {
      console.log("Помилка:", err);
      result(err, null);
      return;
    }
    result(null, { ...newSeed });
  });
};

// 4. Метод: зміни (оновлення) певного запису
Seed.updateById = (id, seed, result) => {
  connection.query(
    "UPDATE Seeds SET FlowerName = ?, GrowthTime = ? WHERE SeedId = ?",
    [seed.FlowerName, seed.GrowthTime, id],
    (err, res) => {
      if (err) {
        console.log("Помилка:", err);
        result(null, err);
        return;
      }
      if (res.affectedRows == 0) {
        result({ kind: "not_found" }, null);
        return;
      }
      result(null, { SeedId: id, ...seed });
    }
  );
};

// 5. Метод: видалення певного запису
Seed.remove = (id, result) => {
  connection.query("DELETE FROM Seeds WHERE SeedId = ?", id, (err, res) => {
    if (err) {
      console.log("Помилка:", err);
      result(null, err);
      return;
    }
    if (res.affectedRows == 0) {
      result({ kind: "not_found" }, null);
      return;
    }
    result(null, res);
  });
};

module.exports = Seed;