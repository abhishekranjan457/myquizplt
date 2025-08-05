import React, { useState, useEffect } from "react";

import { useLocation, useNavigate } from "react-router-dom";
import { Typography, Button, Box } from "@mui/material";

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { score, total, fullName } = location.state || {};

  if (!location.state) {
    return <Typography>No result data.</Typography>;
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: `url(${process.env.PUBLIC_URL + "/bg3.png"})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Box
        sx={{
          backgroundColor: "rgba(201, 90, 90, 0.85)",
          padding: 4,
          borderRadius: 3,
          textAlign: "center",
          maxWidth: 500,
        }}
      >
        <Typography variant="h4" gutterBottom>
          Quiz Completed!
        </Typography>
        <Typography variant="h6" gutterBottom>
          Congratulations, {fullName}!
        </Typography>
        <Typography variant="h5" gutterBottom>
          You have scored {score} out of {total}
        </Typography>
        <Button variant="contained" onClick={() => navigate("/")}>
          Go to Home
        </Button>
      </Box>
    </Box>
  );
};

export default ResultPage;
