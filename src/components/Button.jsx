import React from 'react'

export default function Button({ text1, text2, text3 }) {
  return (
    <>
      {text1 && (
        <button  className="border rounded-3xl px-4 py-2 relative bottom-20 left-[1200px] hover:bg-yellow-500 hover:text-black bg-white">
          {text1}
        </button>
      )}



      {text2 && (
        <button className="border-2 rounded-3xl px-8 py-2 relative top-10 hover:bg-yellow-500 hover:text-black bg-white text-black">
          {text2}
        </button>
      )}

      {text3 && (
        <button className=" border rounded-2xl px-4 py-2 relative hover:bg-yellow-500 hover:text-black bg-white text-black w-[100px] left-[340px] ">
          {text3}
        </button>
      )}


    </>
  )
}
