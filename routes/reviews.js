const express = require("express");
const router = express.Router({mergeParams: true}); // Why merge Params, bcoz we want to merge parent route with the child as we access id of listing as well from the parent route.

const wrapAsync = require("../utils/wrapAsync.js");

const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js");

const reviewController = require("../controllers/reviews.js");


router.post("/", isLoggedIn, validateReview, wrapAsync(reviewController.createReview));

router.delete("/:reviewId",  isLoggedIn, isReviewAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;
