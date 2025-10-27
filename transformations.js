require("dotenv").config();
const cloudinary = require("cloudinary").v2;

/* console.log(
  cloudinary.url("VID20250118164738_udmiio", {
    resource_type: "video",
    info: {
      title: "Biscotti - Italian Bakery",
      subtitle: "Biscotti - Italian Bakery",
    },
    transformation: [
      {
        width: 600,
        height: 600,
        crop: "fill",
        gravity: "auto",
      },
      {
        quality: "auto",
        fetchFormat: "auto",
      },
      {
        overlay: "watermark_vs7ipe",
        gravity: "south_east",
        x: 10,
        y: 40,
        width: 100,
        opacity: 60,
      },
      {
        effect: "volume:-100",
      },
      {
        overlay: {
          public_id: "biscotti_syuyce",
          resource_type: "audio",
          flags: "layer_apply",
        },
      },
      {
        effect: "volume:100",
      },
    ],
    poster: {
      transformation: [
        { width: 600, height: 600, crop: "fill", gravity: "auto" },
        { quality: "auto", fetch_format: "auto" },
      ],
    },
  })
); */

/* console.log(
  cloudinary.url("ldaeskpr9pzos81gmyyt", {
    transformation: [
      { width: 600, height: 600, crop: "fill", gravity: "auto" },
      { quality: "auto", fetch_format: "auto" },
    ],
  })
); */

/* console.log(
  cloudinary.url("zibibbo/qzbarisqtoa4njmdlh9p", {
    resource_type: "video",
    transformation: ["zibibbo-social-1"],
  })
); */
