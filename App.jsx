import { Routes, Route } from "react-router-dom";
import Home from "./Component/Home";
import About from "./Component/About";
import Experience from "./Component/Experience";
import Contact from "./Component/Contact";


function App() {
  return (
    
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/experience" element={<Experience/>} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element ={<Contact/>} />
      </Routes>
  
  );
}

export default App;