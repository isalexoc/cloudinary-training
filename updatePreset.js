require("dotenv").config();
const cloudinary = require("cloudinary").v2;

cloudinary.api
  .create_upload_preset({
    name: "biscotti-backend",
    unsigned: false,
    resource_type: "video",
    transformation: [
      {
        width: 1080,
        crop: "limit",
        quality: "auto:best",
      },
    ],
    eager_async: true,
    eager_notification_url:
      "https://biscotti.app/api/cloudinary/eager-notifications-webhook",
    eager: [
      {
        transformation: [
          { fetch_format: "mp4", video_codec: "h265" },
          { fetch_format: "mp4", video_codec: "h264" },

          {
            width: 600,
            height: 730,
            crop: "fill",
            quality: "auto",
          },
          { gravity: "auto" },
          {
            overlay: "watermark_vs7ipe",
            gravity: "south_east",
            x: 10,
            y: 40,
            width: 100,
            opacity: 60,
          },
          { effect: "volume:-100" },
          {
            overlay: {
              public_id: "biscotti_syuyce",
              resource_type: "audio",
              flags: "layer_apply",
            },
          },
          { effect: "volume:100" },
        ],
      },
    ],
  })
  .then((result) => {
    console.log("Upload preset created successfully:", result);
  })
  .catch((error) => {
    console.error("Error creating upload preset:", error);
  });
