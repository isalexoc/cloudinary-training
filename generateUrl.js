require("dotenv").config();
const cloudinary = require("cloudinary").v2;

// add your Public IDs
// Note that in the transformation array, if you want to use folders you need to use the ':' notation, i.e. 'folder:public_id'
const url = cloudinary.url("zibibbo/qzbarisqtoa4njmdlh9p", {
  resource_type: "video",
  transformation: [
    { transformation: "zibibbo-m-1080" },
    {
      crop: "fit",
      width: 500,
      y: 290,
      color: "#ffffff",
      dpr: 2,
      effect: "shadow:90",
      gravity: "south",

      overlay: {
        font_family: "montserrat",
        font_size: 40,
        font_weight: "bold",
        text_align: "center",
        text: "a a a a a a a a  a a a  a a a a  a aa   a a a  a a a a a a a a a a a a a a a a a a a a a a  a a a a a",
      },
    },
  ],
});

console.log(url);

("https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/video/upload/t_zibibbo-m-1080/c_fit,co_rgb:ffffff,dl_2,e_shadow:90,g_south,l_text:montserrat_65_center_bold:${encodedDescription},w_1000,y_290/v1738800381/${item.video.public_id}.mp4");
