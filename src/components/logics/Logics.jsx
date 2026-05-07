import { useReducer, useState } from "react"
import icon from "../../assets/img/{FE25315D-7F9A-450E-B7EE-6E672155DA65}.png"


    function reducer(state,action){
        switch (action.type) {
            case "ADD":
                return [...state,action.payload]
            case "DELETE":
                return state.filter(item=>item.id!==action.payload)
            case "EDIT":
                return state.map(item=>item.id===action.payload.id?action.payload:item)
            default:
                return state
        }
    }

const Logics = () => {
    let [state,dipatch] = useReducer(reducer,[
        {id:1,title:"Design",img:icon,decription:"Create a stunning brand identity that stands out in the digital landscape"},
        {id:2,title:"Development",img:icon,decription:"Create a stunning brand identity that stands out in the digital landscape"},
        {id:3,title:"Marketing",img:icon,decription:"Create a stunning brand identity that stands out in the digital landscape"},
        {id:4,title:"Branding",img:icon,decription:"Create a stunning brand identity that stands out in the digital landscape"},
    ])

    let [todo,setTodo] = useState("")



  return (
    <>
        
    </>
  )
}

export default Logics