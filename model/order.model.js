const connection = require('../config/config.bd');

const Order = function(order) {
  this.ClientId = order.ClientId;
  this.FlowerId = order.FlowerId;
  this.OrderPrice = order.OrderPrice;
};

Order.getAll = (result) => {
  connection.query("SELECT * FROM `Order`", (err, res) => {
    if (err) return result(err, null);
    result(null, res);
  });
};

Order.findById = (id, result) => {
  connection.query("SELECT * FROM `Order` WHERE OrderId = ?", id, (err, res) => {
    if (err) return result(err, null);
    if (res.length) return result(null, res[0]);
    result({ kind: "not_found" }, null);
  });
};

Order.create = (newOrder, result) => {
  connection.query("INSERT INTO `Order` SET ?", newOrder, (err, res) => {
    if (err) return result(err, null);
    result(null, { OrderId: res.insertId, ...newOrder });
  });
};

Order.updateById = (id, order, result) => {
  connection.query(
    "UPDATE `Order` SET ClientId = ?, FlowerId = ?, OrderPrice = ? WHERE OrderId = ?",
    [order.ClientId, order.FlowerId, order.OrderPrice, id],
    (err, res) => {
      if (err) return result(err, null);
      if (res.affectedRows == 0) return result({ kind: "not_found" }, null);
      result(null, { OrderId: id, ...order });
    }
  );
};

Order.remove = (id, result) => {
  connection.query("DELETE FROM `Order` WHERE OrderId = ?", id, (err, res) => {
    if (err) return result(err, null);
    if (res.affectedRows == 0) return result({ kind: "not_found" }, null);
    result(null, res);
  });
};

module.exports = Order;