import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./Pages/login";
import Signup from "./Pages/signup";
import Home from "./Pages/home";


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;