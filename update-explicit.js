require("dotenv").config();
const cloudinary = require("cloudinary").v2;

cloudinary.uploader
  .explicit("zibibbo/myw0lzjyfq87irer0yu3", {
    type: "upload",
    resource_type: "video",
    unsigned: false,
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
  .then((uploadResult) => console.log(uploadResult))
  .catch((error) => console.error(error));
