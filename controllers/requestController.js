const Request = require("../models/Request");

const createRequest = async (req, res) => {
  const request = await Request.create(req.body);

  res.status(201).json(request);
};

const getRequests = async (req, res) => {
  const requests = await Request.find();

  res.json(requests);
};

module.exports = {
  createRequest,
  getRequests,
};