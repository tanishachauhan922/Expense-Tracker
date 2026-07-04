
import Navbar from './components/Navbar'
import Page1 from './components/Page1'
import { Routes, Route } from "react-router-dom";
import Dashboard from './components/Dashboard';
import { useEffect, useState } from 'react';
import Login from './components/Login';


function App() {
  const[tran,settran] = useState(()=>{
    const savedTransactions=localStorage.getItem("mytransactions");
   if(savedTransactions){
    return JSON.parse(savedTransactions);
}
else{
    return [];
}
  });
  useEffect(() => {
  localStorage.setItem("mytransactions", JSON.stringify(tran));
}, [tran]);
  return (
     <Routes>
      <Route path="/" element={<Page1  tran={tran} settran={settran}/>} />
      <Route path="/Dashboard" element={<Dashboard  tran={tran} settran={settran}/>} />
      <Route path="/Login" element={<Login />} />
    </Routes>

  )
}

export default App
