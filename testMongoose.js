const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose');

var Country = require('./models/country.js').Country

var country = new Country({
    name: "Россия",
    code: "RU"
})
country.save();