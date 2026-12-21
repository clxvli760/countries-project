var express = require('express');
var router = express.Router();

/* GET countries listing. */
router.get('/', function (req, res, next) {
    res.send('Новый маршрутизатор, для маршрутов, начинающихся с countries');
});

router.get("/:code", function (req, res, next) {
    res.send(req.params.code);
});

module.exports = router;