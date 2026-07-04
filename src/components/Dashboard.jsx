import React, { useState } from "react";
import Transacform from "./Transacform";
import { X } from "lucide-react";
function Dashboard({tran,settran}) {
  const [Open, setOpen] = useState(false);
  const [showTransactions, setShowTransactions] = useState(false);
  const addform=()=>{
    setOpen(true);
  }
  const onlyincome= tran.filter((elem)=> elem.type=="Income");
  const incomesum=onlyincome.reduce((sum,elem)=> sum+Number(elem.amount),0);
  const onlyexpense= tran.filter((elem)=> elem.type=="Expense");
  const expensesum=onlyexpense.reduce((sum,elem)=> sum+Number(elem.amount),0);
  const balance=incomesum-expensesum;
  // to delete
  const deleteTransaction=(index)=>{
    settran(tran.filter((_,i) => i!=index));
  }
  return (
    <div className="min-h-screen bg-gradient-to-r from-amber-50 to-white p-10">
       {Open && <Transacform  setOpen={setOpen}  tran={tran} settran={settran}/>}
      {/* Heading */}
      <div className=" bg-amber-500 rounded-2xl">
     <h1 className="text-4xl font-bold text-white p-5 rounded-xl w-fit mx-auto"
>Dashboard
</h1>
</div>
      <p className="text-center text-gray-600 mt-17 text-2xl">
        Welcome Back, Tanisha 👋
      </p>
    
      
      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-8 mt-12">
        <div className="bg-blue-200 rounded-2xl shadow-lg p-6">
          <p className="text-gray-500 text-2xl">Total Balance</p>
           <h1 className="text-3xl font-bold mt-2">₹{balance}</h1>
        </div>
         <div className="bg-green-200 rounded-2xl shadow-lg p-6">
          <p className="text-gray-500 text-2xl">Income</p>
           <h1 className="text-3xl font-bold mt-2">₹{incomesum}</h1>
        </div>
         <div className="bg-red-200 rounded-2xl shadow-lg p-6">
          <p className="text-gray-500 text-2xl">Expense</p>
           <h1 className="text-3xl font-bold mt-2">₹{expensesum}</h1>
        </div>
      </div>

      {/* Add Transaction */}
      <div className="mt-14 bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-semibold mb-6">
          Add New Transaction
        </h2>
        <button  className="bg-amber-500 text-white px-6 py-3 rounded-xl
          hover:bg-amber-600 transition" onClick={addform}>
          + Add Transaction
        </button>
      </div>

      {/* Recent Transactions */}
    <div className="mt-14 bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-semibold mb-6">
          Recent Transaction
        </h2>
        <div className="flex justify-between">
        <p className="text-gray-500 ">{
          tran.length===0? "No transactions yet" : "Transactions" }</p>
        <button  className="bg-amber-500 text-white px-6 py-3 rounded-xl
          hover:bg-amber-600 transition text-xl cursor-pointer" 
          onClick={()=>{setShowTransactions(!showTransactions)}}
          > view
        </button>
        </div>
        {showTransactions && (
    <div className="flex gap-5 flex-col">
    {tran.map((elem,indx)=>(
      <div className="flex border-2 border-black justify-between  ">
        <div className="gap-20 p-6 flex ">
        <div className="flex flex-col gap-5">
          <p>Type={elem.type}</p>
          <p>Amount={elem.amount}</p>
        </div>
        <div className="flex flex-col gap-5">
          <p>Category={elem.category}</p>
          <p>Date={elem.date}</p>
        </div>
        </div>
        <X className="w-6 h-6 text-black cursor-pointer hover:bg-red-600 m-4"
        onClick={() => deleteTransaction(indx)} />
      </div>
    ))}
    </div>
)}
    </div>
    </div>
  );
}

export default Dashboard;