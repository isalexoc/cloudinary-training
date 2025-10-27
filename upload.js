require("dotenv").config();
const cloudinary = require("cloudinary").v2;

//upload images to be worked with in this course, assign public ID for referencing
/* cloudinary.uploader
  .upload("assets/boat-and-lake.jpg")
  .then((result) => console.log(result))
  .catch((error) => console.error(error)); */

/* cloudinary.uploader
  .upload("assets/happiness.mp4", { upload_preset: "biscotti-backend" })
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
   */
/* cloudinary.uploader.upload_large(
  "assets/happiness.mp4",
  { upload_preset: "biscotti-backend", chunk_size: 6000000 },
  function (error, result) {
    console.log(result, error);
  }
); */

/* cloudinary.uploader.upload(
  "assets/happiness.mp4",
  {
    resource_type: "video",
    upload_preset: "biscotti-backend", // Use the preset you just created
  },
  (error, result) => {
    if (error) {
      console.error("Error uploading video:", error);
    } else {
      console.log("Video uploaded successfully:", result);
    }
  }
); */

cloudinary.uploader.upload_large(
  "assets/happiness.mp4",
  {
    resource_type: "video",
    upload_preset: "biscotti-backend",
    timeout: 600000,
  },
  (error, result) => {
    if (error) {
      console.error("Error uploading video:", error);
    } else {
      console.log("Video uploaded successfully:", result);
    }
  }
);
/* cloudinary.uploader.upload("assets/cakeprof.webp", {
  public_id: "cakeprof",
}); */

/* cloudinary.uploader.upload("assets/kitchen.jpg", { public_id: "kitchen" }); */

/* cloudinary.uploader.upload("assets/laughing-woman.jpg", {
  public_id: "laughing-woman",
}); */

/* cloudinary.uploader.upload("assets/man-and-camera.jpg", {public_id: "man-and-camera"}) */

/* cloudinary.uploader.upload("assets/mussels-pot.jpg", {public_id: "mussels-pot"}) */

/* cloudinary.uploader.upload("assets/skateboarder.jpg", {public_id: "skateboarder"}) */

/* cloudinary.uploader.upload("assets/woman-hiker.jpg", {public_id: "woman-hiker"}) */
