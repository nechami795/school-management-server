const express = require('express');
const router = express.Router();
const { sendMail } = require('../Controllers/SendMailController');
const { verify, authorizeRoles } = require("../Middlewares/auth")


router.post('/sendMail', verify, authorizeRoles("admin"), sendMail);

module.exports = router;
