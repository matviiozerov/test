const express = require('express');
const bodyParser = require('body-parser');

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// імпорт всіх маршрутів
const seedRoutes = require('./router/seed.routes');
const greenhouseRoutes = require('./router/greenhouse.routes');
const clientRoutes = require('./router/client.routes');
const plantingRoutes = require('./router/planting.routes');
const flowerRoutes = require('./router/flower.routes');
const orderRoutes = require('./router/order.routes');

// реєстрація всіх маршрутів
app.use('/api/seeds', seedRoutes);
app.use('/api/greenhouses', greenhouseRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/plantings', plantingRoutes);
app.use('/api/flowers', flowerRoutes);
app.use('/api/orders', orderRoutes); 

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Сервер успішно працює на порту ${PORT}`);
});