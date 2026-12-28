const moongose = require('mongoose');
const Schema = moongose.Schema;

const CampgroundSchema = new Schema({
    title: String,
    price: Number,
    image : String,
    description: String,
    location: String
});

module.exports = moongose.model('Campground',CampgroundSchema);