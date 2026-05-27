import './App.css'
import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <>
    <Navbar />
    <div className='p-4'>
      <Outlet />
    </div>
    <ToastContainer />
    </>
  )
}

export default App
