import React from 'react'
import P1leftsec from './P1leftsec'
import P1rightsec from './P1rightsec'
import Card from './Card'
import Navbar from './Navbar';
import Whychoose from './whychoose';
import Footer from './Footer';


function Page1({tran,settran}) {
  const cardinfo=[
    {
    title: "Smart Expense Tracking",
    description:
      "Record every expense effortlessly and keep your daily spending organized in one place.",
  },
  {
    title: "Budget Planning",
    description:
      "Set monthly budgets, monitor your spending habits, and stay in control of your finances.",
  },
  {
    title: "Visual Analytics",
    description:
      "Understand where your money goes with interactive charts and insightful spending reports.",
  },
  {
    title: "Secure Data Storage",
    description:
      "Your transactions are safely stored locally, ensuring your financial records remain available anytime.",
  },
];
  return (
    <div>
      <Navbar />
        {/* Page1 */}
    <div className=" flex items-center justify-between px-16 
    bg-gradient-to-r from-amber-100 to-white h-screen pt-20 "
    id="home">
      {/* Left Section */}
      <P1leftsec />
{/* Right Section */}
<P1rightsec tran={tran} settran={settran}/>
    </div >
    {/* Page2 */}
  
    
   <div className='w-full min-h-screen flex  justify-center scroll-mt-24
    items-center gap-10 px-10 py-20 bg-gradient-to-r from-amber-100 to-white'
    id="features">
      {
        cardinfo.map((elem,indx)=>(
          <Card
            key={indx}
            title={elem.title}
            des={elem.description}
            />
        ))
      }
       </div>
       
       
   {/* page3 */}
   <Whychoose />
   {/* footer */}
   <Footer />
    </div>
  )
}

export default Page1