const connection = require('../config/config.bd');

const Planting = function(planting) {
  this.GreenhouseId = planting.GreenhouseId;
  this.SeedId = planting.SeedId;
  this.PlantingDate = planting.PlantingDate;
  this.PlantedAmount = planting.PlantedAmount;
};

Planting.getAll = (result) => {
  connection.query("SELECT * FROM Plantings", (err, res) => {
    if (err) return result(err, null);
    result(null, res);
  });
};

Planting.findById = (id, result) => {
  connection.query("SELECT * FROM Plantings WHERE PlantingId = ?", id, (err, res) => {
    if (err) return result(err, null);
    if (res.length) return result(null, res[0]);
    result({ kind: "not_found" }, null);
  });
};

Planting.create = (newPlanting, result) => {
  connection.query("INSERT INTO Plantings SET ?", newPlanting, (err, res) => {
    if (err) return result(err, null);
    result(null, { PlantingId: res.insertId, ...newPlanting });
  });
};

Planting.updateById = (id, planting, result) => {
  connection.query(
    "UPDATE Plantings SET GreenhouseId = ?, SeedId = ?, PlantingDate = ?, PlantedAmount = ? WHERE PlantingId = ?",
    [planting.GreenhouseId, planting.SeedId, planting.PlantingDate, planting.PlantedAmount, id],
    (err, res) => {
      if (err) return result(err, null);
      if (res.affectedRows == 0) return result({ kind: "not_found" }, null);
      result(null, { PlantingId: id, ...planting });
    }
  );
};

Planting.remove = (id, result) => {
  connection.query("DELETE FROM Plantings WHERE PlantingId = ?", id, (err, res) => {
    if (err) return result(err, null);
    if (res.affectedRows == 0) return result({ kind: "not_found" }, null);
    result(null, res);
  });
};

module.exports = Planting;