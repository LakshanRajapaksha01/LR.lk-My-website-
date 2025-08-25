import React from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import headerimage from "../assets/images/WhatsApp Image 2024-02-28 at 19.17.53_4b176555.png";
import coverimage from "../assets/images/lakshan new copy.jpg";
import "./Header.css";

const Header: React.FC = () => {
  return (
    <>
      <Box
        component={"header"}
        sx={{
          backgroundColor: "white",
          width: "1535px",
          height: "400px",
          pt: "450px",
        }}
      >
        <img
          src={headerimage}
          alt="Header"
          className="header-image-styled"
          style={{ height: "180%", marginTop: "-430px", marginLeft: "830px" }}
        />
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            backgroundColor: "",
            width: "600px",
            pl: "50px",
          }}
        >
          <Typography
            sx={{
              fontSize: "2rem",
              fontWeight: "bold",
              color: "black",
              marginTop: "-500px",
            }}
          >
            {" "}
            උසස්පෙළ ගණිත අංශයෙන් සමත් වී මොරටුව විශ්වවිද්‍යාලයේ තොරතුරු තාක්ෂණ
            පීඨයට ඇතුලත්ව ඉගෙනුම ලබයි.
          </Typography>
        </Box>
      </Box>
    </>
  );
};

export default Header;
