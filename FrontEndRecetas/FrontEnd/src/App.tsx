import './App.css'
import { Route , Routes} from 'react-router-dom'
import Login from './page/Login'
import Layout from './page/Layout'
import { Home } from './page/Home'
function App() {
  

  return (
    <Routes>
      <Route path='*' element={<Layout/>}>
      <Route path='login' element={<Login/>}/>
      <Route path='home' element = {<Home/>}/>
       </Route>






    </Routes>
  )
}

export default App
