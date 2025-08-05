import React from "react";
import { Routes, Route } from "react-router"; // ✅ use react-router, not react-router-dom here
import Navbar from "./components/Navbar";

import HomePage from "./pages/HomePage";
import CreateQuizPage from "./pages/CreateQuizPage";
import MyQuizPage from "./pages/MyQuizPage";
import PlayQuizPage from "./pages/PlayQuizPage";
import ResultPage from "./pages/ResultPage";
import AuthPage from "./pages/AuthPage";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreateQuizPage />} />
        <Route path="/myquiz" element={<MyQuizPage />} />
        <Route path="/play" element={<PlayQuizPage />} />
        <Route path="/result" element={<ResultPage />} />
        <Route path="/auth" element={<AuthPage />} />
      </Routes>
    </>
  );
}

export default App;
