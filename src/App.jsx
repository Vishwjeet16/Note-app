import { Subtitles } from 'lucide-react';
import React from 'react'

const App = () => {
   
  const [notes,setNotes]=React.useState('')
  const [Motes,setMotes]=React.useState('')

  const [allNotes,setAllNotes]=React.useState([])
  const submitHandler=(e)=>{
    e.preventDefault()
    const copyTask = [...allNotes]
    copyTask.push({
      
      Motes,
      notes
    })
    setAllNotes(copyTask)
    setNotes('')
    setMotes('')
  }

  const deleteNotes=(index)=>{
    const copyTask = [...allNotes]
    copyTask.splice(index,1)
    setAllNotes(copyTask)
  }
  return (
    <div className='h-screen lg:flex overflow-auto bg-black text-white p-10 '>
      
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}
       className=' flex gap-4 p-10 lg:w-1/2  flex-col items-start '>
        <h1 className='text-5xl font-bold '>Add Notes</h1>
        <input
         type="text" 
         value={Motes}
         onChange={(e)=>{
           setMotes(e.target.value)
         }}
         
         placeholder='Enter Notes Heading'
         className='px-5 py-2 w-full border-2 font-medium  outline-none rounded'
         />

        <textarea 
        type="text"
        value={notes}
        onChange={(e)=>{
          setNotes(e.target.value)
        }}
        placeholder='Enter Detaile'
        className='px-5 py-2 flex font-medium items-start flex-row h-32 w-full outline-none border-2 rounded'
        />

        <button type='submit' className='px-5 py-2 active:scale-95 hover:bg-sky-700 bg-sky-600 rounded outline-none w-full'>Add Notes</button>
         
        
      </form>

      {/* section 2 */}
      <div className=' lg:w-1/2 lg:border-l-2 p-10   '>
        
        <h1 className='text-3xl font-bold '>Your Notes</h1>
        <div className='flex  flex-wrap gap-5 justify-start mt-6 h-full overflow-auto'>
          {allNotes.map(function(elem , idx){
            return <div id='left' className='h-60 text-white w-48 rounded-2xl overflow-auto bg-white bg-cover bg-[url(https://i.pinimg.com/736x/c2/51/33/c25133563ef33f95676cc1b8e258c762.jpg)]'>

            
            <h1 className='text-2xl font-bold pt-8 px-5 mb-3  '>{elem.Motes}</h1>
            <h3 className='text-lg mt-3 px-5 leading-tight text-yellow-500'>{elem.notes}</h3>

            <button onClick={deleteNotes} className='w-45 center py-2 hover:bg-red-600 bg-red-500 cursor-pointer active:scale-95 mt-24 font-bold rounded-full ml-1.5 '>Delete</button>
            </div>

            
          })}
          
          
         
        </div>
      </div>
    </div>
  )
}

export default App
