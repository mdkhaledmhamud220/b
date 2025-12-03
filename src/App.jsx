import Home from "./pages/Home"
import { BrowserRouter, Route, Routes} from "react-router-dom"
import MealDetails from "./pages/MealDetails"

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/detail/:catagory" element={<MealDetails/>} />
        </Routes>
      </BrowserRouter>
      
    </>
  )
}

export default App
