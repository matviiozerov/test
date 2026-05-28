const connection = require('../config/config.bd');

const Greenhouse = function(greenhouse) {
  this.GreenhouseName = greenhouse.GreenhouseName;
};

Greenhouse.getAll = (result) => {
  connection.query("SELECT * FROM Greenhouse", (err, res) => {
    if (err) return result(err, null);
    result(null, res);
  });
};

Greenhouse.findById = (id, result) => {
  connection.query("SELECT * FROM Greenhouse WHERE GreenhouseId = ?", id, (err, res) => {
    if (err) return result(err, null);
    if (res.length) return result(null, res[0]);
    result({ kind: "not_found" }, null);
  });
};

Greenhouse.create = (newGreenhouse, result) => {
  connection.query("INSERT INTO Greenhouse SET ?", newGreenhouse, (err, res) => {
    if (err) return result(err, null);
    result(null, { GreenhouseId: res.insertId, ...newGreenhouse });
  });
};

Greenhouse.updateById = (id, greenhouse, result) => {
  connection.query(
    "UPDATE Greenhouse SET GreenhouseName = ? WHERE GreenhouseId = ?",
    [greenhouse.GreenhouseName, id],
    (err, res) => {
      if (err) return result(err, null);
      if (res.affectedRows == 0) return result({ kind: "not_found" }, null);
      result(null, { GreenhouseId: id, ...greenhouse });
    }
  );
};

Greenhouse.remove = (id, result) => {
  connection.query("DELETE FROM Greenhouse WHERE GreenhouseId = ?", id, (err, res) => {
    if (err) return result(err, null);
    if (res.affectedRows == 0) return result({ kind: "not_found" }, null);
    result(null, res);
  });
};

module.exports = Greenhouse;