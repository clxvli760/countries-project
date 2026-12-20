var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function (req, res, next) {
  res.render('index', { title: 'Страны' });
});

var allCountries = [
  { code: "russia", name: "Россия", image: "russia.jpg", region: "Европа / Азия" },
  { code: "china", name: "Китай", image: "china.jpg", region: "Азия" },
  { code: "india", name: "Индия", image: "india.jpg", region: "Азия" },
  { code: "usa", name: "США", image: "usa.jpg", region: "Северная Америка" },
  { code: "indonesia", name: "Индонезия", image: "indonesia.jpg", region: "Азия" },
  { code: "pakistan", name: "Пакистан", image: "pakistan.jpg", region: "Азия" },
  { code: "brazil", name: "Бразилия", image: "brazil.jpg", region: "Южная Америка" },
  { code: "nigeria", name: "Нигерия", image: "nigeria.jpg", region: "Африка" },
  { code: "bangladesh", name: "Бангладеш", image: "bangladesh.jpg", region: "Азия" },
  { code: "japan", name: "Япония", image: "japan.jpg", region: "Азия" },
  { code: "germany", name: "Германия", image: "germany.jpg", region: "Европа" },
  { code: "france", name: "Франция", image: "france.jpg", region: "Европа" }
];

function getOthers(currentCode) {
  return allCountries.filter(function (c) { return c.code !== currentCode; }).slice(0, 3);
}

router.get('/russia', function (req, res, next) {
  res.render('country', {
    title: "Россия",
    picture: "/images/russia.jpg",
    desc: "Самая большая по площади страна мира — 17,1 млн км², почти 1/8 суши. Столица — Москва, валюта — рубль, язык — русский. Интересный факт: Россия занимает 11 часовых поясов, а озеро Байкал — самое глубокое озеро планеты (до 1642 м).",
    others: getOthers('russia')
  });
});

router.get('/china', function (req, res, next) {
  res.render('country', {
    title: "Китай",
    picture: "/images/china.jpg",
    desc: "Одна из древнейших цивилизаций, история которой насчитывает более 5000 лет. Столица — Пекин, валюта — юань, язык — китайский. Интересный факт: Великая Китайская стена — крупнейшее рукотворное сооружение длиной более 21 000 км; а ещё в Китае изобрели бумагу, порох и компас.",
    others: getOthers('china')
  });
});

router.get('/india', function (req, res, next) {
  res.render('country', {
    title: "Индия",
    picture: "/images/india.jpg",
    desc: "Самая населённая страна мира с 2023 года — более 1,4 млрд человек. Столица — Нью-Дели, валюта — рупия. Интересный факт: в Индии 22 официальных языка, а Тадж-Махал строили 22 года и более 20 000 рабочих.",
    others: getOthers('india')
  });
});

router.get('/usa', function (req, res, next) {
  res.render('country', {
    title: "США",
    picture: "/images/usa.jpg",
    desc: "Федеративная республика из 50 штатов, одна из крупнейших экономик мира. Столица — Вашингтон, валюта — доллар США. Интересный факт: в США 63 национальных парка, а Гранд-Каньон достигает 446 км в длину и до 1800 м в глубину.",
    others: getOthers('usa')
  });
});

router.get('/indonesia', function (req, res, next) {
  res.render('country', {
    title: "Индонезия",
    picture: "/images/indonesia.jpg",
    desc: "Крупнейшее островное государство мира — более 17 000 островов. Столица — Джакарта, валюта — рупия. Интересный факт: в Индонезии находится один из самых густонаселённых островов планеты — Ява.",
    others: getOthers('indonesia')
  });
});

router.get('/pakistan', function (req, res, next) {
  res.render('country', {
    title: "Пакистан",
    picture: "/images/pakistan.jpg",
    desc: "Страна на юге Азии, граничит с Индией, Афганистаном, Ираном и Китаем. Столица — Исламабад, валюта — пакистанская рупия. Интересный факт: в Пакистане находится К2 — вторая по высоте вершина мира (8611 м).",
    others: getOthers('pakistan')
  });
});

router.get('/brazil', function (req, res, next) {
  res.render('country', {
    title: "Бразилия",
    picture: "/images/brazil.jpg",
    desc: "Крупнейшая страна Южной Америки и одна из самых биологически разнообразных стран мира. Столица — Бразилиа, валюта — реал. Интересный факт: в Бразилии протекает Амазонка — самая полноводная река планеты, а карнавал в Рио считается крупнейшим в мире.",
    others: getOthers('brazil')
  });
});

router.get('/nigeria', function (req, res, next) {
  res.render('country', {
    title: "Нигерия",
    picture: "/images/nigeria.jpg",
    desc: "Самая населённая страна Африки — более 220 млн человек. Столица — Абуджа, валюта — найра. Интересный факт: Нигерия — крупнейший производитель нефти в Африке, а её киноиндустрия Нолливуд выпускает больше фильмов, чем Голливуд.",
    others: getOthers('nigeria')
  });
});

router.get('/bangladesh', function (req, res, next) {
  res.render('country', {
    title: "Бангладеш",
    picture: "/images/bangladesh.jpg",
    desc: "Одна из самых густонаселённых стран мира: более 170 млн человек на площади 147 570 км². Столица — Дакка, валюта — така. Интересный факт: в Бангладеш находятся одни из крупнейших мангровых лесов мира — Сундарбан.",
    others: getOthers('bangladesh')
  });
});

router.get('/japan', function (req, res, next) {
  res.render('country', {
    title: "Япония",
    picture: "/images/japan.jpg",
    desc: "Островное государство в Восточной Азии, состоящее из более чем 6800 островов. Столица — Токио, валюта — иена. Интересный факт: Япония — одна из самых сейсмоактивных стран мира, а Токио — крупнейшая агломерация планеты.",
    others: getOthers('japan')
  });
});

router.get('/germany', function (req, res, next) {
  res.render('country', {
    title: "Германия",
    picture: "/images/germany.jpg",
    desc: "Крупнейшая экономика Европы и одна из ведущих промышленных стран мира. Столица — Берлин, валюта — евро. Интересный факт: в Германии более 1500 сортов пива и более 400 музеев только в Берлине.",
    others: getOthers('germany')
  });
});

router.get('/france', function (req, res, next) {
  res.render('country', {
    title: "Франция",
    picture: "/images/france.jpg",
    desc: "Одна из самых посещаемых стран мира — более 90 млн туристов в год. Столица — Париж, валюта — евро. Интересный факт: во Франции находится Эйфелева башня высотой 330 м, а Лувр — самый посещаемый музей мира.",
    others: getOthers('france')
  });
});

module.exports = router;