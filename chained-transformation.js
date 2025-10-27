require("dotenv").config();
const cloudinary = require("cloudinary").v2;

// add your Public IDs
// Note that in the transformation array, if you want to use folders you need to use the ':' notation, i.e. 'folder:public_id'
/* const url = cloudinary.url("biscotti/IMG20250118164819_xzieko", {
  transformation: [
    { width: 1000, height: 1000, crop: "fill", gravity: "auto" },
    {
      overlay: "biscotti:IMG20250118201041_orrsjg_06ead7",
      width: 1000,
      height: 1000,
      x: 1000,
      crop: "fill",
    },
    {
      overlay: "biscotti:IMG20250118164604_fs4i1n",
      width: 1000,
      height: 1000,
      y: 1000,
      x: -500,
      crop: "fill",
    },
    {
      overlay: "biscotti:IMG20250118193624_ln2rcg",
      width: 1000,
      height: 1000,
      y: 500,
      x: 500,
      crop: "fill",
    },
    {
      overlay: {
        font_family: "Arial",
        font_size: 100,
        text: "Biscotti",
        font_weight: "bold",
      },
    },
    { radius: "max" },
    { effect: "shadow" },
  ],
}); */

const url = cloudinary.video("zibibbopostsmall1_onvz3n", {
  transformation: [
    { aspect_ratio: "1:1", gravity: "auto", width: 300, crop: "fill" },
    { radius: "max" },
    { effect: "volume:-100" },
    { color: "#000", effect: "make_transparent:20" },
  ],
});

console.log(url);
