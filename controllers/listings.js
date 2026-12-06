const Listing = require("../models/listing.js");
const ExpressError = require("../utils/ExpressError.js");

const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({accessToken: mapToken});

module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});

    res.render("listings/index.ejs", { allListings });
};

module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

module.exports.createListing = async (req, res) => {
    let response = await geocodingClient.forwardGeocode({
        query: req.body.listing.location,
        limit: 1,
    })
    .send();

    let url = req.file.secure_url;
    let filename = req.file.display_name;
    
    let { listing } = req.body;

    const newListing = new Listing(listing);
    newListing.owner = req.user._id;

    newListing.image = {url, filename};
    newListing.geometry = response.body.features[0].geometry;

    // console.log(newListing);

    await newListing.save();
    req.flash("success", "New Listing Created!");

    res.redirect("/listings");

};

module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;

    let listing = await Listing.findById(id);

    if(!listing)
    {
        req.flash("error", "Listing you requested for doesn't exist!");
        return res.redirect("/listings");
    }

    res.render("listings/edit.ejs", { listing });
};

module.exports.updateListing = async (req, res) => {

    if(!req.body.listing)
    {
        throw new ExpressError(400, "Send Valid data for Listing!");
    }

    let { id } = req.params;

    // console.log(req.body.listing);

    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing});

    let response = await geocodingClient.forwardGeocode({
        query: req.body.listing.location,
        limit: 1,
    })
    .send();

    listing.geometry = response.body.features[0].geometry;

    if(req.file)
    {
        let url = req.file.secure_url;
        let filename = req.file.display_name;

        listing.image = {url, filename};
    }

    await listing.save();

    req.flash("success", "Listing Updated!");

    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {

    let { id } = req.params;
    // console.log("Delete request received for ID:", id);

    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted!");

    res.redirect("/listings");
};

module.exports.showListing = async (req, res) => {

    let { id } = req.params;
    const listing = await Listing.findById(id).populate("owner").populate({path: "reviews", populate: {path: "author"}});
    // console.log(listing);

    if(!listing)
    {
        req.flash("error", "Listing you requested for doesn't exist!");
        return res.redirect("/listings");
    }

    res.render("listings/show.ejs", { listing });
};
