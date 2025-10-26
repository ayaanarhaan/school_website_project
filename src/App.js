
import './App.css';
import Nav from './components/navbar'
import Home_page from './components/home_page';
import About_page from './components/about';
import Admission from './components/admission';
import { BrowserRouter,Routes,Route} from "react-router"


function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home_page />} />
        <Route path="/about" element={<About_page />} />
        <Route path='/admission' element={<Admission />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
