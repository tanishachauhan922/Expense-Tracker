import React, { useState } from 'react'

function P1rightsec({tran,settran}) {
  const onlyincome= tran.filter((elem)=> elem.type=="Income");
  const incomesum=onlyincome.reduce((sum,elem)=> sum+Number(elem.amount),0);
  const onlyexpense= tran.filter((elem)=> elem.type=="Expense");
  const expensesum=onlyexpense.reduce((sum,elem)=> sum+Number(elem.amount),0);
  const balance=incomesum-expensesum;
  const [boxdetails, setboxdetails] = useState([])
  const ratio= incomesum===0? 0 :Math.round((expensesum/incomesum)*100);
  return (
      <div className="w-1/2 flex justify-center items-center">
  <div className="w-[500px] bg-white rounded-[30px] shadow-2xl 
  border-4 p-8  border-gray-200">

    {/* Total Balance */}
    <div className="bg-gradient-to-r from-amber-400 to-amber-500 text-white rounded-3xl p-6 shadow-lg">
      <p className="text-sm opacity-90">Total Balance</p>
      <h2 className="text-4xl font-bold mt-2">₹{balance}</h2>
    </div>
    {/* Income & Expense */}
    <div className="flex gap-5 mt-8">

      <div className="flex-1 bg-green-50 border border-green-100 rounded-2xl p-5 hover:scale-105 transition-all duration-300">
        <p className="text-green-600 font-medium">Income</p>
        <h3 className="text-3xl font-bold text-green-700 mt-2">
          ₹{incomesum}
        </h3>
      </div>

      <div className="flex-1 bg-red-50 border border-red-100 rounded-2xl p-5 hover:scale-105 transition-all duration-300">
        <p className="text-red-600 font-medium">Expense</p>
        <h3 className="text-3xl font-bold text-red-700 mt-2">
          ₹{expensesum}
        </h3>
      </div>

    </div>

    {/* Decorative Progress */}
    <div className="mt-8">
      <div className="flex justify-between text-sm
       text-gray-500 mb-2">
        <span>Expense Ratio</span>
        <span>{ratio}%</span>
      </div>

      <div className="w-full h-3 bg-gray-200 rounded-full">
        <div  className="h-3 bg-amber-500 rounded-full"
         style={{ width: `${Math.min(ratio, 100)}%` }} 
         ></div>
      </div>
    </div>

  </div>
</div>
  )
}

export default P1rightsec
