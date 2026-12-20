var mongoose = require('mongoose')
var Schema = mongoose.Schema

var countrySchema = new Schema({
    code: {
        type: String,
        unique: true,
        required: true
    },
    name: String,
    capital: String,
    region: String,
    population: Number,
    area: Number,
    currency: String,
    language: String,
    flag: String,
    description: String,
    created: {
        type: Date,
        default: Date.now
    }
})

module.exports.Country = mongoose.model("Country", countrySchema)