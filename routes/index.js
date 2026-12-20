var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница России */
router.get('/russia', function (req, res, next) {
  res.send("<h1>Страница России</h1>")
});

/* Страница Китая */
router.get('/china', function (req, res, next) {
  res.send("<h1>Страница Китая</h1>")
});

/* Страница Индии */
router.get('/india', function (req, res, next) {
  res.send("<h1>Страница Индии</h1>")
});

/* Страница США */
router.get('/usa', function (req, res, next) {
  res.send("<h1>Страница США</h1>")
});

/* Страница Индонезии */
router.get('/indonesia', function (req, res, next) {
  res.send("<h1>Страница Индонезии</h1>")
});

/* Страница Пакистана */
router.get('/pakistan', function (req, res, next) {
  res.send("<h1>Страница Пакистана</h1>")
});

/* Страница Бразилии */
router.get('/brazil', function (req, res, next) {
  res.send("<h1>Страница Бразилии</h1>")
});

/* Страница Нигерии */
router.get('/nigeria', function (req, res, next) {
  res.send("<h1>Страница Нигерии</h1>")
});

/* Страница Бангладеш */
router.get('/bangladesh', function (req, res, next) {
  res.send("<h1>Страница Бангладеш</h1>")
});

/* Страница Японии */
router.get('/japan', function (req, res, next) {
  res.send("<h1>Страница Японии</h1>")
});

/* Страница Германии */
router.get('/germany', function (req, res, next) {
  res.send("<h1>Страница Германии</h1>")
});

/* Страница Франции */
router.get('/france', function (req, res, next) {
  res.send("<h1>Страница Франции</h1>")
});

module.exports = router;
