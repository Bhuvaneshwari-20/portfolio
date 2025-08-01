import './App.css';
import About from './components/About';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="App">    
   <Header/>
   <Hero/>
   <About/>
   <Projects/>
   <Contact/>
    </div>
  );
}

export default App;
