import { useDispatch, useSelector } from "react-redux"
import { decress, incress } from "./redux/CountSlice"

function App() {
  const count = useSelector(state => state.count.value)

    const dispatch = useDispatch()

  return (
    <>
     <div>
       <h1> {count} </h1>
        
       <button onClick={() => dispatch(incress())}> incress </button>
       <button onClick={() => dispatch(decress())}> decress </button>

     </div>
    </>
  )
}

export default App
