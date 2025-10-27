require("dotenv").config();
const cloudinary = require("cloudinary").v2;

cloudinary.api
  .resources_by_asset_folder("zibibbo", {
    max_results: "499",
    resource_type: "video",
  })
  .then((result) => {
    result.resources.map((resource) => {
      cloudinary.uploader
        .explicit(resource.public_id, {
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
    });
  })
  .catch((error) => console.error(error));
