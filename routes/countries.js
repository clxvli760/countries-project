var express = require('express')
var router = express.Router()
var Country = require('../models/country').Country;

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
    { code: "ru", name: "Россия", image: "russia.jpg", region: "Европа / Азия" },
    { code: "cn", name: "Китай", image: "china.jpg", region: "Азия" },
    { code: "in", name: "Индия", image: "india.jpg", region: "Азия" },
    { code: "us", name: "США", image: "usa.jpg", region: "Северная Америка" },
    { code: "id", name: "Индонезия", image: "indonesia.jpg", region: "Азия" },
    { code: "pk", name: "Пакистан", image: "pakistan.jpg", region: "Азия" },
    { code: "br", name: "Бразилия", image: "brazil.jpg", region: "Южная Америка" },
    { code: "ng", name: "Нигерия", image: "nigeria.jpg", region: "Африка" },
    { code: "bd", name: "Бангладеш", image: "bangladesh.jpg", region: "Азия" },
    { code: "jp", name: "Япония", image: "japan.jpg", region: "Азия" },
    { code: "de", name: "Германия", image: "germany.jpg", region: "Европа" },
    { code: "fr", name: "Франция", image: "france.jpg", region: "Европа" }
];

function getOthers(currentCode) {
    return allCountries.filter(function (c) { return c.code !== currentCode; }).slice(0, 3);
}

/* GET countries listing. */
router.get('/', function (req, res, next) {
    res.send('Новый маршрутизатор, для маршрутов, начинающихся с countries');
});

/* Страница страны */
router.get("/:code", async function (req, res, next) {
    var countries = await Country.find({ code: req.params.code });
    console.log(countries)
    if (!countries.length) return next(new Error("Нет такой страны в базе"))
    var country = countries[0];
    res.render('country', {
        title: country.name,
        picture: images[country.code],
        desc: country.description,
        others: getOthers(country.code.toLowerCase())
    })
});

module.exports = router;