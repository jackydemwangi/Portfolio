import { BrowserRouter, Routes, Route} from 'react-router-dom';
import Message from './Message';
import Nav from './Nav';
import './index.css';
import About from './About';
import Contact from './Contact';

function App(){
  return (
    < >
      
      <BrowserRouter>
    <div className='body'>
      <Nav />
       
         
       <Routes>
        <Route path="/" element={<Message />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        
      </Routes>
      </div>
    </BrowserRouter>
        
        </>
  )
}

export default App;