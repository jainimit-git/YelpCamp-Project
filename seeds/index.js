const express = require('express');
const app = express();
const path = require('path');
const moongose = require('mongoose');
const Campground = require('../models/campground');
const cities = require('./cities');
const {places,descriptors} = require('./seedHelpers');


//to find any made index into the databse we use db.campgrounds.find({})
//basically by whatever name you have formed your databse quesries..
// you make it small intial to find and put it into plural form 
moongose.connect('mongodb://localhost:27017/yelp-camp')

const db = moongose.connection;
db.on('error',console.error.bind(console,'connection error:'));
db.once('open',()=>{
    console.log('Database connected');
})

const sample = array => array[Math.floor(Math.random()*array.length)];


const seedDb = async ()=>{
    await Campground.deleteMany({});
    for(let i = 0;i<50;i++){
        const random1000 = Math.floor(Math.random()*1000);
        const camp = new Campground({
            location: `${cities[random1000].city}, ${cities[random1000].state}`,
            title: `${sample(descriptors)} ${sample(places)}`,
            image: `https://picsum.photos/400?random=${Math.random()}`,
            description : 'hello ${i} world'
        })
        await camp.save();
    }
}

seedDb();