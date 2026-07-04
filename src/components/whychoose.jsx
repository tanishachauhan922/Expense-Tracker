import React from 'react'

function whychoose() {
  return (
    
   <div className="py-24 bg-gradient-to-r from-amber-100"
    id="facilities">

  <h1 className="text-5xl font-bold text-center">
    Why Choose
    <span className="text-amber-500"> Budget Tracker?</span>
  </h1>

  <p className="text-center text-gray-500 mt-5 text-xl">
    Everything you need to manage your finances in one place.
  </p>

  <div className="grid grid-cols-2 gap-10 max-w-6xl mx-auto mt-20">

    <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition duration-300 border-t-4 border-amber-500">
      <div className="text-5xl">📊</div>

      <h2 className="text-2xl font-bold mt-5">
        Smart Analytics
      </h2>

      <p className="text-gray-500 mt-3">
        Get instant insights into your income, expenses and overall balance.
      </p>
    </div>


    <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition duration-300 border-t-4 border-amber-500">
      <div className="text-5xl">💰</div>

      <h2 className="text-2xl font-bold mt-5">
        Expense Tracking
      </h2>

      <p className="text-gray-500 mt-3">
        Record every transaction and monitor your spending habits.
      </p>
    </div>


    <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition duration-300 border-t-4 border-amber-500">
      <div className="text-5xl">📅</div>

      <h2 className="text-2xl font-bold mt-5">
        Transaction History
      </h2>

      <p className="text-gray-500 mt-3">
        Access all previous transactions anytime with organized records.
      </p>
    </div>


    <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition duration-300 border-t-4 border-amber-500">
      <div className="text-5xl">⚡</div>

      <h2 className="text-2xl font-bold mt-5">
        Fast & Responsive
      </h2>

      <p className="text-gray-500 mt-3">
        Built with React and Tailwind CSS for a seamless experience.
      </p>
    </div>

  </div>

</div>
    
  )
}

export default whychoose
