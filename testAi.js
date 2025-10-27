require("dotenv").config();
const cloudinary = require("cloudinary").v2;

console.log(
  cloudinary.image("assets/happy-couple.jpg", {
    aspect_ratio: "16:9",
    background: "gen_fill",
    width: 1250,
    crop: "pad",
  })
);
