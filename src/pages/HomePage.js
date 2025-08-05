import React, { useState, useEffect } from "react";
import { Card, CardContent, Typography, Grid, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  const cards = [
    { title: "Create New Quiz", path: "/create" },
    { title: "My Quizes", path: "/myquiz" },
    { title: "Play Quiz", path: "/play" },
  ];

  return (
    <Box
      sx={{
        minHeight: "87vh",
        backgroundImage: `url(${process.env.PUBLIC_URL + "/qpp.jpg"})`,
        backgroundSize: "cover",
        backgroundColor: "rgba(94, 25, 68, 1)",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 1,
      }}
    >
      <Box
        sx={{
          backgroundColor: "rgba(230, 232, 236, 0.32)",
          borderRadius: 4,
          p: 3,
        }}
      >
        <Grid container spacing={3} justifyContent="center">
          {cards.map((card, index) => (
            <Grid item xs={10} sm={6} md={4} key={index}>
              <Card
                onClick={() => navigate(card.path)}
                sx={{
                  cursor: "pointer",
                  textAlign: "center",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: 6,
                  },
                }}
              >
                <CardContent>
                  <Typography variant="h6">{card.title}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default HomePage;
