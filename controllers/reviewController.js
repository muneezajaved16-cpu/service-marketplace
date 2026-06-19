const Review = require("../models/Review");

const createReview = async (req, res) => {
  const review = await Review.create(req.body);

  res.status(201).json(review);
};

const getReviews = async (req, res) => {
  const reviews = await Review.find();

  res.json(reviews);
};

module.exports = {
  createReview,
  getReviews,
};