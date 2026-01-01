import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import Feed from "./pages/feed";
import Recommend from "./pages/recommend";
import Navbar from "./components/navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/feed" element={<Feed/>}/>
        <Route path="/recommend" element={<Recommend/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
