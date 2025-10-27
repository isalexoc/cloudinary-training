require("dotenv").config();

const cloudinary = require("cloudinary").v2;

const videoUrl = cloudinary.url(
  "biscotti/IMG20250122205412_kozfut_4a310f_d2bdta",
  {
    resource_type: "image",
    transformation: [
      {
        flags: "splice",
        overlay: "biscotti:10056_aywpk3_kwk6pu",
      },
      { flags: "layer_apply" },
    ],
  }
);

console.log(videoUrl);
