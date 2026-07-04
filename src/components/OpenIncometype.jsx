import React from 'react'

function OpenIncometype({setOpentype,setType}) {
  return (
    <div className='inset-0 fixed bg-black/40  flex items-center justify-center'>
       <div className="bg-white p-8 rounded-xl w-150 flex flex-col">
           <select onChange={(e)=>{setOpentype(false),
            setType(e.target.value);
           }}>
              <option>Select Type</option>
    <option>Income</option>
    <option>Expense</option>
</select>
     </div>
      
      
    </div>
  )
}

export default OpenIncometype
