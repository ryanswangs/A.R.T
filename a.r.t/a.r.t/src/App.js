import {BrowserRouter, Routes, Route} from 'react-router-dom';

import Home from './Homepages/Home';
import Register from './Homepages/Register';
import Blog from './Homepages/Blog';
import About from './Homepages/About';
import Gallery from './Homepages/Gallery';


function App() {
  return (
    <div className="App">
      <BrowserRouter>

        <Routes> 
          <Route path="/" element={< Home />} />
          <Route path="/register" element={< Register />} />
          <Route path="/blog" element={< Blog />} />
          <Route path="/about" element={< About />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
        
      </BrowserRouter>
    </div>
  );
}

export default App;
