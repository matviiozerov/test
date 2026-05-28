const mysql = require('mysql');

const connection = mysql.createConnection({
  host: 'localhost',       
  user: 'root',            
  password: '',          
  database: 'FlowerCompany' 
});

connection.connect((err) => {
  if (err) {
    console.error('Помилка підключення до БД: ' + err.stack);
    return;
  }
  console.log('З`єднання з БД успішно підключено');
});

module.exports = connection;