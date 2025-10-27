require("dotenv").config();
const cloudinary = require("cloudinary").v2;

cloudinary.api
  .create_upload_preset({
    name: "zibibbo-backend-small-files",
    unsigned: false,
    resource_type: "video",

    transformation: [
      { fetch_format: "mp4", video_codec: "h265" },
      { fetch_format: "mp4", video_codec: "h264" },

      {
        width: 1080,
        height: 1920,
        crop: "limit",
        quality: "auto:best",
      },
    ],

    eager_async: true,
    eager_notification_url:
      "https://zibbibo-menu.vercel.app/api/cloudinary/eager-notifications-webhook",
    eager: [
      {
        transformation: [
          { fetch_format: "mp4", video_codec: "h265" },
          { fetch_format: "mp4", video_codec: "h264" },

          {
            width: 478,
            height: 850,
            crop: "limit",
            quality: "auto:best",
          },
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
