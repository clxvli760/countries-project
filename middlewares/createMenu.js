var Country = require("../models/country").Country

module.exports = async function (req, res, next) {
    res.locals.nav = []

    var menu = await Country.find({}, { _id: 0, name: 1, code: 1 });
    console.log(menu);
    if (menu.length != 0) {
        res.locals.nav = menu;
    }
    next();
}