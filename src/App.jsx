import { BrowserRouter, Routes, Route } from "react-router-dom";

import Welcome from "./pages/Welcome";
import Story from "./pages/Story";
import Question from "./pages/Question";
import Forever from "./pages/Forever";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/story" element={<Story />} />
        <Route path="/question" element={<Question />} />
        <Route path="/forever" element={<Forever />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;