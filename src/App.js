import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import SampleUseState from './components/SampleUseState';
import SampleUseEffect from './components/SampleUseEffect';

function App() {
  
  return (
    <div className="App">
     <SampleUseState/>
     <SampleUseEffect/>
    </div>
  );
}

export default App;
