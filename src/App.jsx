import { Suspense } from "react"
import Bottles from "./Components/Bottles/Bottles"



const fetchPromise = fetch("./bottle.json").then(res => res.json())
function App() {


  return (
    <>
     
     <Suspense fallback={<p>Data is loading..................</p>}>
      <Bottles bottles={fetchPromise}>

      </Bottles>
     </Suspense>
  
     
    </>
  )
}

export default App
