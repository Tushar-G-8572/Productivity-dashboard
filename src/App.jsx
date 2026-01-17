import { useState } from "react";
import { Route, Routes } from "react-router-dom";

import Loader from "./components/Loader";
import Home from "./components/Home";
import Todo from "./pages/Todo";
import Motivation from "./pages/Motivation";
import DailyPlanner from "./pages/DailyPlanner";
import PomodaroPage from "./pages/PomodaroPage";
import DailyActivity from "./pages/DailyActivity";
import { ToastContainer } from "react-toastify";

const App = () => {
  const [isReady, setIsReady] = useState(false);
  if (!isReady) {
    return <Loader onComplete={() => setIsReady(true)} />;
  }

  return (
    <div>
      <ToastContainer theme="dark" />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/todo" element={<Todo />} />
      <Route path="/motivation" element={<Motivation />} />
      <Route path="/daily-planner" element={<DailyPlanner />} />
      <Route path="/pomodaro" element={<PomodaroPage />} />
      <Route path="/daily-activity" element={<DailyActivity />} />
    </Routes>
    </div>
  );
};

export default App;
