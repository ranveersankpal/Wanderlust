const express = require("express");
const router = express.Router();
const Listing = require("../models/listing");
const Booking = require("../models/booking");
const wrapAsync = require("../utils/warpAsync");
const ExpressError = require("../utils/ExpressError");
const {listingSchema} = require("../schema");
const methodOverride = require("method-override");

const validateListing = (req, res, next)=>{
    let {error} = listingSchema.validate(req.body);
    if(error){
        throw new ExpressError(400, error); 
    }else{
        next();
    }
}


router.get("/", wrapAsync (async (req, res)=>{
    let allListings = await Listing.find({});
    res.render("listings/index.ejs", {allListings});
}));

router.get("/new",(req, res)=>{
    res.render("listings/new.ejs");
});

router.post("/", validateListing, wrapAsync(async (req, res)=>{
    const newListing = new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");
}));

router.get("/:id/edit", wrapAsync (async (req, res)=>{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    res.render("listings/edit.ejs", {listing});
}));

router.put("/:id", validateListing, wrapAsync (async(req, res)=>{
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id, {...req.body.listing});
    res.redirect(`/listings/${id}`);
}));

router.delete("/:id", wrapAsync (async(req, res)=>{
    let {id} = req.params;
    let delListing = await Listing.findByIdAndDelete(id);
    console.log(delListing);
    res.redirect("/listings");
}));

router.post("/:id/book", wrapAsync(async (req, res) => {
    // Handle any booking logic if necessary
    // Send a successful response
    res.json({ success: true });
}));



router.get("/:id", wrapAsync (async (req, res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id).populate("reviews");
    res.render("listings/book.ejs", {listing});
}));

module.exports = router;