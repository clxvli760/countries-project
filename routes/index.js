var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function (req, res, next) {
  req.session.country = "Россия";
  res.render('index', { title: 'Страны', counter: req.session.counter });
});

module.exports = router;