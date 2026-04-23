import { Routes, Route, Link } from 'react-router'
import DisplayData from './DisplayData'
import AddNewData from './AddNewData'
function App() {

  return (
    <>
      <div className='text-center m-2'>
        <Link className='btn btn-primary mr-3' to="/">Display Data</Link>
        <Link className='btn btn-danger' style={{
        marginLeft:"10px"
        }} to={"/add"}>Add New Data</Link>
      </div>
      <Routes>
        <Route path='/' element={<DisplayData />} />
        <Route path='/add' element={<AddNewData />} />
      </Routes>
    </>
  )
}

export default App;
