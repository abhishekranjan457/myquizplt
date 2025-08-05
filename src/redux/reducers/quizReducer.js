import { useEffect } from "react";

const initialState = {
  questions: JSON.parse(localStorage.getItem("questions")) || [],
};

export const quizReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_QUESTION":
      const updated = [...state.questions, action.payload];
      localStorage.setItem("questions", JSON.stringify(updated));
      return { ...state, questions: updated };
    case "SET_QUESTIONS":
      return { ...state, questions: action.payload };
    default:
      return state;
  }
};
