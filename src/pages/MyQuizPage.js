import React, { useState, useEffect } from "react";
import {
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Paper,
  Box,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@mui/material";

const MyQuizPage = () => {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("questions")) || [];
    setQuestions(saved);
  }, []);

  const deleteQuestion = (idx) => {
    if (window.confirm("Are you sure you want to delete this question?")) {
      const updated = questions.filter((_, i) => i !== idx);
      localStorage.setItem("questions", JSON.stringify(updated));
      setQuestions(updated);
    }
  };

  const toggleStatus = (idx) => {
    const updated = [...questions];
    updated[idx].active = !updated[idx].active;
    localStorage.setItem("questions", JSON.stringify(updated));
    setQuestions(updated);
  };

  return (
    <Box
      sx={{
        minHeight: "87vh",
        backgroundColor: "rgba(157, 187, 196, 0.9)",
        backgroundImage: `url(${process.env.PUBLIC_URL + "/qp.jpg"})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        display: "flex ",
        flexDirection: "column",

        alignItems: "center",
        justifyContent: "center",
        px: 5,
      }}
    >
      <Box
        sx={{
          backgroundColor: "rgba(19, 20, 36, 0.9)",
          borderRadius: 3,
          maxWidth: 1000,
          mx: "auto",
          p: 4,
        }}
      >
        <Typography variant="h4" align="center" gutterBottom>
          My Quizzes
        </Typography>
        <Typography variant="subtitle2" align="center" gutterBottom>
          Total Quizzes: {questions.length}
        </Typography>

        <Paper
          elevation={4}
          sx={{
            mt: 3,
            backgroundColor: "rgba(16, 63, 150, 0.23)",
            overflowX: "auto",
          }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#c62828" }}>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Title
                </TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Status
                </TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Created Date
                </TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {questions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    No quizzes created yet.
                  </TableCell>
                </TableRow>
              ) : (
                questions.map((q, idx) => (
                  <TableRow key={idx}>
                    <TableCell>{q.title}</TableCell>
                    <TableCell>{q.active ? "Active" : "Inactive"}</TableCell>
                    <TableCell>
                      {new Date(q.date).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Button
                        onClick={() => deleteQuestion(idx)}
                        color="error"
                        variant="outlined"
                        size="small"
                      >
                        Delete
                      </Button>
                      <Button
                        onClick={() => toggleStatus(idx)}
                        color={q.active ? "warning" : "success"}
                        variant="outlined"
                        size="small"
                        sx={{ ml: 1 }}
                      >
                        {q.active ? "Deactivate" : "Activate"}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Paper>
      </Box>
    </Box>
  );
};

export default MyQuizPage;
