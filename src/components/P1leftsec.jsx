import React from 'react'
import Dashboard from './Dashboard'
import { useNavigate } from 'react-router-dom'


function P1leftsec() {
  const navigate= useNavigate();
  const Dashboardrunning=()=>{
 navigate("/Dashboard")
  }
  return (
      <div className="w-1/2">
        <h1 className="text-6xl font-bold leading-tight text-gray-900">
          Track Your
          <span className="text-amber-500"> Finances </span>
          With Confidence
        </h1>

        <p className="text-lg text-gray-600 mt-6 max-w-lg">
          Monitor your income, expenses, and savings in one place.
          Stay on top of your budget and make smarter financial decisions
          every day.
        </p>

        <div className="mt-8 flex gap-4 ">
          <button className="bg-amber-500 cursor-pointer text-white px-20 py-3 
          rounded-xl font-semibold hover:bg-amber-600 transition"
          onClick={Dashboardrunning}>
            Get Started
          </button>

          
        </div>
      </div>
  )
}

export default P1leftsec
