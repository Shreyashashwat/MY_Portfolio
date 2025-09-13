import React from 'react'

const Cards = ({name,skills,status}) => {
  return (
    <div className='w-80 ml-5 rounded  flex flex-col items-center mb-10 relative shadow-lg bg-gradient-to-br from-gray-900 via-gray-800 to-black' >
        <div className='heading font-bold text-3xl pt-7'>{name}</div>
        <p className='flex flex-col  items-center py-5 min-mb-5 mb-15'>Tech stack:
           
       {Array.isArray(skills) && skills.map((ele, index) => (
  <span key={index}>{ele}</span>
))}
        </p>
        <h2 className='bg-gray-700 w-80 border-0 outline-0 rounded flex justify-center font-semibold absolute bottom-0 text-xl  py-2 '>{status}</h2>

      
    </div>
  
  )
}

export default Cards
