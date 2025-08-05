import { useEffect } from "react";

export const addQuestion = (question) => {
  return {
    type: "ADD_QUESTION",
    payload: question,
  };
};

export const setQuestions = (questions) => {
  return {
    type: "SET_QUESTIONS",
    payload: questions,
  };
};
