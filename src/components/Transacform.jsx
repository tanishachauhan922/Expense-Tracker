import { useState } from "react";
import OpenIncometype from "./OpenIncometype";

function Transacform({setOpen,tran,settran}) {
  const [Opentype, setOpentype] = useState(false);
    const [Type, setType] = useState("Choose Type");
    const [Amount, setAmount] = useState("")
    const [Category, setCategory] = useState("");
    const [Date, setDate] = useState("")
  const addtypes = (e) => {
    e.preventDefault();
    setOpentype(true);
  };
  const handleAddTransaction = (e) => {
    e.preventDefault();
    if ( Amount === "" || Category.trim() === "" || Type === "Choose Type" || Date === "") {
        alert("Please fill all the fields!");
        return;
    }
    const newtransaction = {
        amount: Amount,
        category: Category,
        type: Type,
        date: Date,
    };
    settran([...tran, newtransaction]);
    setOpen(false);
};
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
      {Opentype && <OpenIncometype setOpentype={setOpentype} 
                                   setType={setType}/>}
      <div className="bg-white w-[550px] rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-amber-600">
          Add Transaction
        </h1>

        <form className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-xl font-medium">Amount</label>
            <input
              className="border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-amber-400"
              type="number"
              value={Amount}
              placeholder="Enter Amount"
              onChange={(e)=>setAmount(e.target.value)}
              
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xl font-medium">Category</label>
            <input
              className="border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-amber-400"
              type="text"
              value={Category}
              placeholder="Enter Category"
              onChange={(e)=> setCategory(e.target.value)}
            />
          </div>
          <button
            type="button"
            onClick={addtypes}
            value={Type}
            onChange={(e)=> e.target.value}
            className="bg-amber-500 hover:bg-amber-600 text-white rounded-xl py-3 font-semibold transition"
          > {Type}
          </button>
          <div className="flex flex-col gap-2">
            <label className="text-xl font-medium">Date</label>
            <input className="border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-amber-400"
              type="date" 
              value={Date}
              onChange={(e)=>setDate(e.target.value)}/>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl font-semibold transition"
              onClick={handleAddTransaction}
            >Add Transaction
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

export default Transacform;