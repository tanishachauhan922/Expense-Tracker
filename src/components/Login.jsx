import { useState } from "react";

function Login() {
    const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const handleSubmit = (e)=>{
    e.preventDefault();
    if(email==="" || password===""){
        alert("Please fill all fields");
        return;
    }
    alert("Login Successful");
}
  return (
   <div>
  <div className="min-h-screen bg-gradient-to-r from-amber-100 to-white
   flex justify-center items-center">
    <div className="bg-white w-[450px] rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-amber-600">
    Sign In
</h1>
<form className="flex flex-col gap-5 mt-8"
onSubmit={handleSubmit}>
    <div className="flex flex-col gap-2">
    <label>Email</label>

    <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        className="border rounded-xl p-3"
    />
</div>
<div className="flex flex-col gap-2">
    <label>Password</label>

    <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        className="border rounded-xl p-3"
    />
</div>
<button
type="submit"
className="bg-amber-500 text-white py-3 rounded-xl hover:bg-amber-600"
   >
    Sign In
</button>
</form>
    </div>

   </div>
    </div>
  )
}

export default Login
