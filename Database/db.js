const mysql = require('mysql2');
const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env;
const pool = mysql.createPool({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    connectionLimit: 10, // Ограничение количества одновременных соединений
    waitForConnections: true, // Ждать доступного соединения, если пул переполнен
    queueLimit: 0 // Ограничить количество запросов в очереди (0 - неограниченно)
});

// Проверка подключения и обработка ошибок
pool.getConnection((err, connection) => {
    if (err) {
        console.error("Ошибка подключения к БД:", err);
    } else {
        console.log("Успешно подключено к БД");
        connection.release(); // Возвращаем соединение в пул
    }
});

// Функция для выполнения запросов к БД (с колбэком)
const query = (sql, values, callback) => {
    pool.getConnection((err, connection) => {
        if (err) {
            callback(err, null); // Передаем ошибку в колбэк
            return;
        }
        connection.query(sql, values, (err, result, fields) => {
            connection.release(); // Возвращаем соединение в пул

            callback(err, result ); // Передаем результаты и ошибку в колбэк
        });
    });
};

module.exports = { query };