const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose');

const Country = mongoose.model('Country', { name: String });

const country = new Country({ name: 'Россия' });
country.save().then(() => console.log('Страна сохранена'));