const Review = require("../models/review.js");
const Listing = require("../models/listing.js"); 

module.exports.createReview = async (req, res) => {
    let {id} = req.params;

    let listing = await Listing.findById(id);

    let newReview = new Review(req.body.reviews);
    newReview.author = req.user._id;
    
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    // console.log("New review has been created");
    req.flash("success", "New Review Created!");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyReview = async (req, res) => {
    let {id} = req.params;
    let {reviewId} = req.params;

    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);

    // console.log("Review has been deleted");
    req.flash("success", "Review Deleted!");

    res.redirect(`/listings/${id}`);
};
