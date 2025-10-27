require("dotenv").config();
const cloudinary = require("cloudinary").v2;

// Create the upload preset for certificate images
cloudinary.api
  .update_upload_preset("portfolio-certificates", {
    unsigned: false,
    folder: "portfolio/certificates",
    resource_type: "image",
    transformation: [
      {
        width: 1200,
        height: 800,
        crop: "pad",
        quality: "auto",
        fetch_format: "auto",
        background: "auto",
      },
      {
        effect: "auto_contrast",
      },
    ],
    use_filename: true,
    unique_filename: true,
    overwrite: true,
    // Add tags for better organization
    tags: ["certificate", "portfolio"],
  })
  .then((result) => {
    console.log("Certificate upload preset created successfully:", result);
  })
  .catch((error) => {
    console.error("Error creating upload preset:", error);
  });
