import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css';
import Homeview from './views/Homeview';
import Sub1 from './views/Sub1';
import Sub2 from './views/Sub2';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes> 
          <Route path='/' element={<Homeview />} />
          <Route path='/sub1' element={<Sub1 />} />
          <Route path='/sub2' element={<Sub2 />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
