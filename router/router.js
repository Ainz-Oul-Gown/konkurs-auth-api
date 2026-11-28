const Router = require('express');
const router = new Router();
const authHandler = require('../Auth/authHandlers');

router.post('/login',
    authHandler.loginHandler);

module.exports = router; //Экспорт маршрутов