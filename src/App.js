
import { BrowserRouter,Route,Routes } from "react-router-dom";
import Home from "./pages/home";
import Navbar from "./components/Navbar";
import About from "./pages/about";
import Skills from "./pages/skills";
import Projects from "./pages/projects";
import Contact from "./pages/contact";
import Footer from "./pages/footer";

function App() {
  return (
     <BrowserRouter>
     <Navbar/>
     <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/about" element={<About/>}></Route>
      <Route path="/skills" element={<Skills/>}></Route>
      <Route path="/projects" element={<Projects/>}></Route>
      <Route path="/contact" element={<Contact/>}></Route>
      
     </Routes>
     <Footer/>
     </BrowserRouter>
  );
}

export default App;
