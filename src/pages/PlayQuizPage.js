import React, { useState, useEffect } from "react";
import {
  Button,
  TextField,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  Card,
  CardContent,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const BackgroundWrapper = ({ children }) => (
  <Box
    sx={{
      minHeight: "100vh",
      width: "100%",
      backgroundImage: `url(${process.env.PUBLIC_URL + "/1.png"})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      px: 2,
    }}
  >
    {children}
  </Box>
);

const PlayQuizPage = () => {
  const [fullName, setFullName] = useState("");
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [started, setStarted] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("questions")) || [];
    const active = saved.filter((q) => q.active);
    setQuestions(active);
  }, []);

  const handleStart = () => {
    if (fullName.length < 5 || fullName.length > 50) {
      alert("Full name must be between 5 and 50 characters.");
      return;
    }
    setStarted(true);
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      let score = 0;
      answers.forEach((ans, idx) => {
        if (parseInt(ans) === parseInt(questions[idx].correctAnswer)) score++;
      });
      navigate("/result", {
        state: { score, total: questions.length, fullName },
      });
    }
  };

  if (!started) {
    return (
      <BackgroundWrapper>
        <Box
          sx={{
            p: 4,
            backgroundColor: "rgba(87, 110, 24, 0.6)",
            borderRadius: 3,
            maxWidth: 400,
            width: "100%",
            color: "#fff",
          }}
        >
          <Typography variant="h5" gutterBottom align="center">
            Enter your full name to start
          </Typography>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleStart();
            }}
          >
            <TextField
              label="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              fullWidth
              margin="normal"
              sx={{
                input: { color: "#fff" },
                label: { color: "#fff" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#fff" },
                  "&:hover fieldset": { borderColor: "#fff" },
                  "&.Mui-focused fieldset": { borderColor: "#fff" },
                },
              }}
            />

            <Button type="submit" variant="contained" fullWidth>
              Start Quiz
            </Button>
          </form>
        </Box>
      </BackgroundWrapper>
    );
  }

  if (questions.length === 0) {
    return (
      <BackgroundWrapper>
        <Typography sx={{ p: 4, textAlign: "center", color: "#fff" }}>
          No active questions available.
        </Typography>
      </BackgroundWrapper>
    );
  }

  const q = questions[current];
  const optionLabels = ["A", "B", "C", "D", "E", "F"];

  return (
    <BackgroundWrapper>
      <Card
        sx={{
          maxWidth: 600,
          width: "100%",
          mx: "auto",
          boxShadow: 6,
          backgroundColor: "rgba(163, 105, 17, 0.5)",
          color: "#fff",
        }}
      >
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Question {current + 1} of {questions.length}
          </Typography>

          <Typography
            variant="h5"
            align="center"
            fontWeight="bold"
            gutterBottom
            sx={{ textTransform: "capitalize" }}
          >
            {q.title}
          </Typography>

          <Typography sx={{ mb: 2 }}>{q.question}</Typography>

          <RadioGroup
            value={answers[current] || ""}
            onChange={(e) => {
              const updated = [...answers];
              updated[current] = e.target.value;
              setAnswers(updated);
            }}
          >
            {q.options.map((opt, idx) => (
              <FormControlLabel
                key={idx}
                value={(idx + 1).toString()}
                control={<Radio />}
                label={`${optionLabels[idx]}. ${opt}`}
                sx={{ color: "#fff" }}
              />
            ))}
          </RadioGroup>

          <Box mt={2} textAlign="right">
            <Button
              variant="contained"
              onClick={handleNext}
              disabled={!answers[current]}
            >
              {current === questions.length - 1 ? "Submit" : "Next Question"}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </BackgroundWrapper>
  );
};

export default PlayQuizPage;
