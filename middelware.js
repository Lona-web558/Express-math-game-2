const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {

    const token = req.cookies.token;

    if (!token) {
        return res.redirect("/login");
    }

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch {
        res.redirect("/login");
    }
};

const User = require("./User");

module.exports = async function(req, res, next) {

    const user = await User.findById(req.user.id);

    if (!user || !user.isAdmin) {
        return res.status(403).send("Access Denied");
    }

    next();
};