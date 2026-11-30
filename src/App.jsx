import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import Popup from "./components/Popup.jsx";

function App() {
  return (
    <>
      <Home />
      <About />
      <Skills />
      <Projects />
      <Experience />

      <footer className="site-footer text-center text-white py-3">
        <small>© 2026 Mahendra Kunwar. All Rights Reserved.</small>
      </footer>

      <Popup />
    </>
  );
}

export default App;