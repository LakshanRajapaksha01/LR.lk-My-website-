import React from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import headerimage from "../assets/images/WhatsApp Image 2024-02-28 at 19.17.53_4b176555.png";

const Header: React.FC = () => {
  return (
    <>
       <Box component={"header"} sx={{ backgroundColor: "white", width: "1535px", height: "400px" , pt: "270px" }} >
        <img src={headerimage} alt="Header" style={{ height: "200%", marginTop: "-430px", marginLeft: "830px" }} />
       <Box sx={{ position: "relative", zIndex: 1, backgroundColor: "", width: "600px", pl: "50px"}}>
        <Typography sx={{ fontSize: "2rem", fontWeight: "bold", color: "black", marginTop: "-500px" }}> Paper class එකට සම්බන්ධවන සිසුන් පහත whatsapp group එකට සම්බන්ධවන්න.</Typography>
       </Box>
      </Box>
       
    </>
  );
};

export default Header;
