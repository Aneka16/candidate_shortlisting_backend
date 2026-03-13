const axios = require("axios");

exports.getFlavorProfile = async (ingredient) => {
  const response = await axios.get(
    `${process.env.FLAVOR_API_URL}/properties/by-description?name=${ingredient}`,
    {
      headers: {
        Authorization: process.env.FLAVOR_API_KEY,
        "Content-Type": "application/json"
      }
    }
  );

  return response.data;
};
