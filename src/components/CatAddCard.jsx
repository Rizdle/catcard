import React from 'react'

function CatAddCard({cat,hdlAdd}) {
  console.log(cat)

  return  (
        <div style={{
            height: "220px",
            width: "300px",
            border: "1px solid blue",
            margin: "8px"
        }}>

          <div style={{height:'150px',overflow:"hidden"}}>
            <img src={cat.url} 
            style={{objectFit:"cover" ,maxWidth:"300px"}}/>
          </div>

            <div style={{display:'flex',
              justifyContent:"space-evenly",
              margin:"3px"
            }}>
              <p>catID : {cat.id}</p>
              <button style={{backgroundColor:"coral"}} onClick={()=>{hdlAdd(cat.id)}}>Add </button>
            </div>
            
        </div>
    )
}

export default CatAddCard

