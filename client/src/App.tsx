import React from 'react';
import logo from './logo.svg';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Bill } from './components/bill';
import { Bills } from './components/allBills';
import { UploadBill } from './components/uploadBill';

function App() {
  return (
    <div className="App">
       <BrowserRouter>
              <Routes>
                <Route path="/bill" element={<Bill/>}/>
                <Route path="/bills" element={< Bills/>}/>
                <Route path="/upload" element={< UploadBill/>}/>
              </Routes>
          </BrowserRouter>
    </div>
  );
}

export default App;
