if(process.env.NODE_ENV != "production")
{
    require('dotenv').config({path: "../.env"});
}

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const mongoUrl = process.env.MONGO_URL

async function main()
{
    await mongoose.connect(mongoUrl);
}

main()
.then(() => {
    console.log("Connected to DB");
})
.catch((err) => {
    console.log(err);
});

const initDB = async () => {
    // 1 Cleaup exiting data in the DB
    await Listing.deleteMany();
    initData.data = initData.data.map((obj) => ({...obj, owner: "6ac8e0e2ee37e124e9043a9b"}));
    await Listing.insertMany(initData.data);

    console.log("Data was initialized");
    await mongoose.connection.close();
}

initDB();
