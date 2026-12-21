var express = require('express')
var router = express.Router()
var Country = require('../models/country').Country;
var checkAuth = require("../middlewares/checkAuth.js");


var images = {
    RU: '/images/russia.jpg',
    CN: '/images/china.jpg',
    IN: '/images/india.jpg',
    US: '/images/usa.jpg',
    ID: '/images/indonesia.jpg',
    PK: '/images/pakistan.jpg',
    BR: '/images/brazil.jpg',
    NG: '/images/nigeria.jpg',
    BD: '/images/bangladesh.jpg',
    JP: '/images/japan.jpg',
    DE: '/images/germany.jpg',
    FR: '/images/france.jpg'
};

var allCountries = [
    { code: "RU", name: "Россия", image: "russia.jpg", region: "Европа / Азия" },
    { code: "CN", name: "Китай", image: "china.jpg", region: "Азия" },
    { code: "IN", name: "Индия", image: "india.jpg", region: "Азия" },
    { code: "US", name: "США", image: "usa.jpg", region: "Северная Америка" },
    { code: "ID", name: "Индонезия", image: "indonesia.jpg", region: "Азия" },
    { code: "PK", name: "Пакистан", image: "pakistan.jpg", region: "Азия" },
    { code: "BR", name: "Бразилия", image: "brazil.jpg", region: "Южная Америка" },
    { code: "NG", name: "Нигерия", image: "nigeria.jpg", region: "Африка" },
    { code: "BD", name: "Бангладеш", image: "bangladesh.jpg", region: "Азия" },
    { code: "JP", name: "Япония", image: "japan.jpg", region: "Азия" },
    { code: "DE", name: "Германия", image: "germany.jpg", region: "Европа" },
    { code: "FR", name: "Франция", image: "france.jpg", region: "Европа" }
];

function getOthers(currentCode) {
    return allCountries.filter(function (c) { return c.code !== currentCode; }).slice(0, 3);
}

/* GET countries listing. */
router.get('/', function (req, res, next) {
    res.send('Новый маршрутизатор, для маршрутов, начинающихся с countries');
});

/* Страница страны */
router.get("/:code", checkAuth, async function (req, res, next) {
    var countries = await Country.find({ code: req.params.code });
    console.log(countries)
    if (!countries.length) return next(new Error("Нет такой страны в базе"))
    var country = countries[0];
    res.render('country', {
        title: country.name,
        picture: images[country.code],
        desc: country.description,
        others: getOthers(country.code)
    })
});

module.exports = router;