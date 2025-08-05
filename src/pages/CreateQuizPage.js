import React, { useState, useEffect } from "react";

import {
  Box,
  Typography,
  TextField,
  Button,
  Modal,
  Radio,
  RadioGroup,
  FormControlLabel,
} from "@mui/material";

const CreateQuizPage = () => {
  const [openModal, setOpenModal] = useState(true);
  const [questionType, setQuestionType] = useState("mcq");
  const [quizTitle, setQuizTitle] = useState("");
  const [questions, setQuestions] = useState([]);
  const [questionText, setQuestionText] = useState("");
  const [options, setOptions] = useState([]);
  const [newOption, setNewOption] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("");

  const addOption = () => {
    if (newOption.trim()) {
      setOptions([...options, newOption.trim()]);
      setNewOption("");
    }
  };

  const deleteOption = (index) => {
    const updatedOptions = options.filter((_, i) => i !== index);
    setOptions(updatedOptions);
  };

  const addQuestion = () => {
    if (questionText.length < 10 || questionText.length > 200) {
      alert("Question must be between 10 and 200 characters.");
      return;
    }
    if (options.length < 2) {
      alert("Add at least 2 options.");
      return;
    }
    const answerNum = parseInt(correctAnswer);
    if (!answerNum || answerNum < 1 || answerNum > options.length) {
      alert("Correct answer must be a valid option number.");
      return;
    }

    const newQuestion = {
      question: questionText,
      options,
      correctAnswer: answerNum.toString(),
    };

    setQuestions([...questions, newQuestion]);
    setQuestionText("");
    setOptions([]);
    setCorrectAnswer("");
  };

  const saveQuiz = () => {
    if (quizTitle.length < 10 || quizTitle.length > 30) {
      alert("Quiz title must be between 10 and 30 characters.");
      return;
    }
    if (questions.length === 0) {
      alert("Add at least one question.");
      return;
    }

    const saved = JSON.parse(localStorage.getItem("questions")) || [];

    const quizQuestions = questions.map((q) => ({
      ...q,
      title: quizTitle,
      active: true,
      date: new Date().toISOString(),
    }));

    localStorage.setItem(
      "questions",
      JSON.stringify([...saved, ...quizQuestions])
    );

    alert("Quiz saved successfully!");

    setQuizTitle("");
    setQuestions([]);
  };

  return (
    <Box
      sx={{
        minHeight: "80vh",
        backgroundImage: `url(${process.env.PUBLIC_URL + "/qpp.jpg"})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        p: 3,
      }}
    >
      {/* Optional overlay */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(202, 206, 204, 0.8)",
          zIndex: 0,
        }}
      />
      <Box sx={{ position: "relative", zIndex: 1 }}>
        <Modal open={openModal}>
          <Box
            sx={{
              backgroundColor: "#fff",
              p: 3,
              width: 300,
              m: "100px auto",
              borderRadius: 2,
            }}
          >
            <Typography variant="h6" gutterBottom>
              Select Question Type
            </Typography>
            <RadioGroup
              value={questionType}
              onChange={(e) => setQuestionType(e.target.value)}
            >
              <FormControlLabel
                value="mcq"
                control={<Radio />}
                label="MCQ (Single Correct)"
              />
              <FormControlLabel
                value="multi"
                control={<Radio />}
                label="MCQ (Multi Correct)"
                disabled
              />
            </RadioGroup>
            <Button
              variant="contained"
              fullWidth
              onClick={() => setOpenModal(false)}
            >
              OK
            </Button>
          </Box>
        </Modal>

        {questionType === "mcq" && (
          <>
            <Typography variant="h5" gutterBottom>
              Create New Quiz
            </Typography>

            <TextField
              label="Quiz Title"
              fullWidth
              value={quizTitle}
              onChange={(e) => setQuizTitle(e.target.value)}
              margin="normal"
            />

            <Typography variant="h6" sx={{ mt: 1 }}>
              Add Question
            </Typography>

            <TextField
              label="Question Text"
              fullWidth
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              margin="normal"
            />

            <Box sx={{ mt: 2 }}>
              <TextField
                label="New Option"
                value={newOption}
                onChange={(e) => setNewOption(e.target.value)}
                size="small"
                fullWidth
              />
              <Button
                onClick={addOption}
                variant="outlined"
                size="small"
                sx={{ mt: 1 }}
              >
                Add Option
              </Button>
            </Box>

            {options.map((opt, idx) => (
              <Box
                key={idx}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  mt: 1,
                }}
              >
                <Typography sx={{ mr: 1 }}>
                  {idx + 1}. {opt}
                </Typography>
                <Button
                  size="small"
                  color="error"
                  onClick={() => deleteOption(idx)}
                >
                  Delete
                </Button>
              </Box>
            ))}

            <TextField
              label="Correct Answer Number (e.g. 1)"
              value={correctAnswer}
              onChange={(e) => setCorrectAnswer(e.target.value)}
              margin="normal"
            />

            <Box sx={{ mt: 2 }}>
              <Button variant="contained" onClick={addQuestion}>
                Add Question
              </Button>
            </Box>

            <Box sx={{ mt: 3 }}>
              <Typography variant="h6">
                Questions Added: {questions.length}
              </Typography>
              {questions.map((q, idx) => (
                <Box
                  key={idx}
                  sx={{
                    mt: 1,
                    p: 2,
                    border: "1px solid #ccc",
                    borderRadius: 1,
                    backgroundColor: "#f4f4f4",
                  }}
                >
                  <Typography variant="subtitle1">
                    Q{idx + 1}: {q.question}
                  </Typography>
                  <Typography variant="body2">
                    Options: {q.options.join(", ")}
                  </Typography>
                  <Typography variant="body2">
                    Correct Answer: Option {q.correctAnswer}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Button variant="contained" sx={{ mt: 3 }} onClick={saveQuiz}>
              Save Quiz
            </Button>
          </>
        )}
      </Box>
    </Box>
  );
};

export default CreateQuizPage;
