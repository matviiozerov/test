const connection = require('../config/config.bd');

const Client = function(client) {
  this.ClientName = client.ClientName;
  this.PhoneNumber = client.PhoneNumber;
  this.EmailAddress = client.EmailAddress;
};

Client.getAll = (result) => {
  connection.query("SELECT * FROM Client", (err, res) => {
    if (err) return result(err, null);
    result(null, res);
  });
};

Client.findById = (id, result) => {
  connection.query("SELECT * FROM Client WHERE ClientId = ?", id, (err, res) => {
    if (err) return result(err, null);
    if (res.length) return result(null, res[0]);
    result({ kind: "not_found" }, null);
  });
};

Client.create = (newClient, result) => {
  connection.query("INSERT INTO Client SET ?", newClient, (err, res) => {
    if (err) return result(err, null);
    result(null, { ClientId: res.insertId, ...newClient });
  });
};

Client.updateById = (id, client, result) => {
  connection.query(
    "UPDATE Client SET ClientName = ?, PhoneNumber = ?, EmailAddress = ? WHERE ClientId = ?",
    [client.ClientName, client.PhoneNumber, client.EmailAddress, id],
    (err, res) => {
      if (err) return result(err, null);
      if (res.affectedRows == 0) return result({ kind: "not_found" }, null);
      result(null, { ClientId: id, ...client });
    }
  );
};

Client.remove = (id, result) => {
  connection.query("DELETE FROM Client WHERE ClientId = ?", id, (err, res) => {
    if (err) return result(err, null);
    if (res.affectedRows == 0) return result({ kind: "not_found" }, null);
    result(null, res);
  });
};

module.exports = Client;