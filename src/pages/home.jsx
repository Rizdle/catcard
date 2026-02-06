import React, { useEffect, useState } from 'react'
import CatAddCard from '../components/CatAddCard'
import CatDeleteCard from '../components/CatDeleteCard'

function Home() {
const [cat,setCat] = useState([])
const[isLoading,setIsLoading] = useState(true)
const [selected,setSelected]= useState([])

useEffect(()=>{hdlfetch()},[])



const hdlfetch=()=>{
  setIsLoading(true)
  fetch('https://api.thecatapi.com/v1/images/search?limit=10')
  .then((res)=>res.json())
  .then((data)=>{
    console.log(data)
    setCat(data)
    setIsLoading(false)
  })
}

const hdlAdd=(id)=>{
  const index= cat.findIndex((e)=>{return e.id == id})
  setSelected(prv=>[...prv,cat[index]])
  
}

///////////////////////////////////////////////////////////////////////////////////
console.log(selected)
const hdlDelete= (id)=>{
  const index= selected.findIndex((e)=>{return e.id == id})
  const clone = [...selected]
  clone.splice(index,1)
  setSelected(clone)
}
  return (
    
    <div>
          <div style={{height:'50px',
             backgroundColor:'gray',
             textAlign:'center',
             color:'white', fontSize:"30px"}}>   

          CatAddCard

          </div>
          <div style={{
            display:'flex',
            justifyContent:'center',
            margin:'18px'
          }}>
            <button style={{backgroundColor: "red"}}
            onClick={hdlfetch}>
            RandomCat</button>
          </div>


        <div style={{display:"flex",flexWrap:'wrap'}}>

          {isLoading? (<p>Loading</p>):
          cat.map((e)=> <CatAddCard cat={e} hdlAdd={hdlAdd}/>)}

        </div>      

<hr/>

    <div style={{display:"flex",flexWrap:'wrap'}}>
            
          {selected.length == 0 
          ? 
          (<p>no cat selected</p>):
          selected.map((e)=> <CatDeleteCard selectCat={e} hdlDelete={hdlDelete}/>)}

        </div>      
        


    </div>

  )
}

export default Home

