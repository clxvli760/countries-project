const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose');

var schema = mongoose.Schema({ name: String });
schema.methods.hello = function () {
    console.log(this.name + " — страна из нашей коллекции")
}

const Country = mongoose.model('Country', schema);

const country = new Country({ name: 'Россия' });
country.save().then(() => country.hello());