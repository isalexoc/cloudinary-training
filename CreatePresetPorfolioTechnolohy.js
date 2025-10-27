require("dotenv").config();
const cloudinary = require("cloudinary").v2;

cloudinary.api
  .create_upload_preset({
    name: "portfolio-technology-icons",
    unsigned: false,
    folder: "portfolio/technology-icons",
    resource_type: "image",
    transformation: [
      // First resize the image
      {
        width: 100,
        height: 100,
        crop: "fill",
        gravity: "auto",
      },
      // Then apply the circular mask
      {
        radius: "max",
      },
      // Convert to PNG to ensure transparency support
      {
        fetch_format: "png",
      },
    ],
    use_filename: true,
    unique_filename: true,
    overwrite: true,
  })
  .then((result) => {
    console.log("Upload preset created successfully:", result);
  })
  .catch((error) => {
    console.error("Error creating upload preset:", error);
  });
