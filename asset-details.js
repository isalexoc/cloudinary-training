require("dotenv").config();
const cloudinary = require("cloudinary").v2;

cloudinary.api
  .resource("biscotti_syuyce", { resource_type: "video" })
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
