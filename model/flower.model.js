const connection = require('../config/config.bd');

const Flower = function(flower) {
  this.PlantingId = flower.PlantingId;
  this.HarvestDate = flower.HarvestDate;
};

Flower.getAll = (result) => {
  connection.query("SELECT * FROM Flowers", (err, res) => {
    if (err) return result(err, null);
    result(null, res);
  });
};

Flower.findById = (id, result) => {
  connection.query("SELECT * FROM Flowers WHERE FlowerId = ?", id, (err, res) => {
    if (err) return result(err, null);
    if (res.length) return result(null, res[0]);
    result({ kind: "not_found" }, null);
  });
};

Flower.create = (newFlower, result) => {
  connection.query("INSERT INTO Flowers SET ?", newFlower, (err, res) => {
    if (err) return result(err, null);
    result(null, { FlowerId: res.insertId, ...newFlower });
  });
};

Flower.updateById = (id, flower, result) => {
  connection.query(
    "UPDATE Flowers SET PlantingId = ?, HarvestDate = ? WHERE FlowerId = ?",
    [flower.PlantingId, flower.HarvestDate, id],
    (err, res) => {
      if (err) return result(err, null);
      if (res.affectedRows == 0) return result({ kind: "not_found" }, null);
      result(null, { FlowerId: id, ...flower });
    }
  );
};

Flower.remove = (id, result) => {
  connection.query("DELETE FROM Flowers WHERE FlowerId = ?", id, (err, res) => {
    if (err) return result(err, null);
    if (res.affectedRows == 0) return result({ kind: "not_found" }, null);
    result(null, res);
  });
};

module.exports = Flower;