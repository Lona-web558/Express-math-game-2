const express = require("express");
const auth = require("./middleware");
const admin = require("./admin");

const User = require("./User");
const Withdrawal = require("../models/Withdrawal");

const router = express.Router();

router.get("/admin", auth, admin, async (req, res) => {

    const users = await User.find();

    const withdrawals = await Withdrawal.find()
        .populate("user");

    res.render("admin", {
        users,
        withdrawals
    });

});

module.exports = router;