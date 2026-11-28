const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { body, validationResult } = require('express-validator');
require('dotenv').config();
const {REFRESH_SECRET_KEY, ACCESS_SECRET_KEY} = process.env;
const db = require("../Database/db");

async function loginHandler(req, res) {
    // Валидация данных
    await body('login').notEmpty().withMessage('login обязательнен').run(req);
    await body('password').notEmpty().withMessage('password обязательнен').run(req);

    // Проверка на наличие ошибок валидации
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const user = req.body;

    await db.query('SELECT * FROM Users WHERE login = ?', [user.login], async (error, result) => {
        if (error) {
            console.error('Ошибка выборки из БД:', error);
            return res.status(500).json({error: 'Ошибка сервера'});
        }

                console.log(await bcrypt.hash(user.password, 10))

        if (result.length > 0 && await bcrypt.compare(user.password, result[0].password)) {
            const user_data = result[0];

            await db.query('SELECT role FROM Roles WHERE role_id = ?', [result[0].role_id], async (error, result) => {
                if(error){
                    console.error('Ошибка выборки из БД:', error);
                    return res.status(500).json({error: 'Ошибка сервера'});
                }
                const role = result[0].role_id
                const payload = { user_id: user_data.user_id, role_id: role };
                const accessToken = jwt.sign(payload, ACCESS_SECRET_KEY, { expiresIn: '1h' });
                const refreshToken = jwt.sign(payload, REFRESH_SECRET_KEY, { expiresIn: '14d' });

                res.cookie('refreshToken', refreshToken, {httpOnly: true, sameSite: 'strict'});
                res.status(200).json({access_token: accessToken, role: role});
            });
        } else {
            res.status(401).json({error:"Неверный логин или пароль"});
        }
    });
}

module.exports = {loginHandler}