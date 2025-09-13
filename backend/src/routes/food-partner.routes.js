const express = require('express')
const foodController = require("../controllers/food-partner.controllers")
const authMiddleware = require("../middlewares/auth.middlewares")

const router = express.Router()

/* GET /api/food-partner/:id [protected]*/
router.get("/:id",
    authMiddleware.authUserMiddleware,
    foodController.getFoodPartnerById)

module.exports = router