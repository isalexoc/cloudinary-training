require("dotenv").config();
const cloudinary = require("cloudinary").v2;

/* cloudinary.api
  .create_transformation(
    "zibibbo-social-0",
    "f_mp4,vc_h265/f_mp4,vc_h264/c_limit,h_1920,w_1080/q_auto:best/e_vignette/e_boomerang/e_progressbar:frame:494635:8/e_volume:-100/l_audio:audiozibibbo1_y7d0pd/e_volume:100/g_north,l_logozibibbo_f3ibd3,o_60,y_10"
  )
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error);
  }); */

/* cloudinary.api
  .create_transformation(
    "zibibbo-social-image",
    "g_north,l_logozibibbo_f3ibd3,o_60,y_10"
  )
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error);
  }); */

/* cloudinary.api
  .create_transformation(
    "zibibbo-m-1080",
    "f_mp4,vc_h265/f_mp4,vc_h264/c_limit,h_1920,q_auto:best,w_1080/e_vignette/e_boomerang/e_progressbar:frame:494635:8/e_volume:-100/l_audio:audiozibibbo1_y7d0pd/e_volume:100/g_north,l_logozibibbo_f3ibd3,o_60,y_10"
  )
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error);
  });
 */

/* cloudinary.api
  .update_transformation(
    "zibibbo-social-6",
    "f_mp4,vc_h265/f_mp4,vc_h264/c_limit,h_1920,q_auto:best,w_1080/e_vignette/e_boomerang/e_progressbar:frame:494635:8/e_volume:-100/l_audio:zibibbo_sound6_clayjo/e_volume:100/g_north,l_logozibibbo_f3ibd3,o_60,y_10"
  )
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error);
  });
 */
/* cloudinary.api
  .update_transformation(
    "zibibbo-social-1",
    "f_mp4,vc_h265/f_mp4,vc_h264/c_limit,h_1920,q_auto:best,w_1080/e_vignette/e_boomerang/e_progressbar:frame:494635:8/e_volume:-100/l_audio:zibibbo_sound1_ltkedk/e_volume:100/g_north,l_logozibibbo_f3ibd3,o_60,y_10"
  )
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error);
  }); */

/* 
https://res.cloudinary.com/isaacdev/video/upload/c_fill,g_auto,h_600,w_600/q_auto/g_south_east,l_watermark_vs7ipe,o_60,w_100,x_10,y_40/e_volume:-100/l_audio:biscotti_syuyce/e_volume:100/f_auto:video/VID20250118205355_umdwxb?_s=vp-2.3.0
// 
//  */

cloudinary.api
  .create_transformation(
    "biscotti-social-10",
    "f_mp4,vc_h265/f_mp4,vc_h264/c_limit,h_1920,q_auto:best,w_1080/e_boomerang/e_progressbar:frame:494635:8/e_volume:-100/l_audio:biscotti_sound10_wb9xln/e_volume:100"
  )
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error);
  });

/* biscotti_sound0_kpfgvt
  biscotti_sound1_tqenbs
  biscotti_sound2_yyways
  biscotti_sound3_tbzxvw
  biscotti_sound4_ocyrox
  biscotti_sound5_lv8dha
  biscotti_sound6_pkze5b
  biscotti_sound7_juq5tk
  biscotti_sound8_d7wuwc
  biscotti_sound9_zevpyu
  biscotti_sound10_wb9xln
  biscotti_sound11_bdglek
  biscotti_sound12_bi8n9f
  biscotti_sound13_fuvtfo
  biscotti_sound14_txtwvb
  biscotti_sound15_zjzqsp
  biscotti_sound16_nzc0m9 */
