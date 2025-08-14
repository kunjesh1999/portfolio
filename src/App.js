import logo from './logo.svg';
import './App.css';
import Header from './Header';
import Home from './Home';
import Education from './Education';
import Services from './Services';
import About from './About';
import Contact from './Contact';
import Footer from './Footer';
import { Homescript } from "./Homescript";
import { useEffect } from 'react';
function App() {
    useEffect(() => {
    Homescript();
  }, []);
  return (
    <div className="App">
      <Header
        
      />
      <Home/>
      <Education/>
      <Services/>
      <About/>
      <Contact/>
      <Footer/>
    </div>
  );
}

export default App;
