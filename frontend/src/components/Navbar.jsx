import { Link , useNavigate } from 'react-router-dom';
import axios from '../helpers/axios.js';
import AuthContext from '../contexts/AuthContext.jsx';
import { useContext } from 'react';
const Navbar = () => {
    let navigate = useNavigate();
    let {user, dispatch} = useContext(AuthContext);
    console.log("user in navbar", user);

    let handleLogout = () => {
        axios.post('api/users/logout')
        .then(res => {
            if(res.status === 200){
                dispatch({type: "LOGOUT"});
                navigate('/login');
            }
        })
        .catch(err => {
            console.log(err);
        });
    }
    return (
        <div className="p-7">
            <div className='flex justify-between items-center'>
                <h1 className='text-2xl font-bold text-blue-300'>Recipe App</h1>
                <nav className='space-x-4'>
                    <Link to="/" className='hover:text-blue-500 transition-colors duration-300 text-blue-300'>Home</Link>
                    <Link to="/about" className='hover:text-blue-500 transition-colors duration-300 text-blue-300'>About</Link>
                    <Link to="/contact" className='hover:text-blue-500 transition-colors duration-300 text-blue-300'>Contact</Link>
                    <Link to="/create-recipe" className='hover:text-blue-500 transition-colors duration-300 text-blue-300'>Create Recipe</Link>
                    {!user && <Link to="/login" className='hover:text-blue-500 transition-colors duration-300 text-blue-300'>Login</Link>}
                    {!user && <Link to="/register" className='hover:text-blue-500 transition-colors duration-300 text-blue-300'>Register</Link>}
                    {!!user && <button onClick={handleLogout} className='hover:text-blue-500 transition-colors duration-300 text-blue-300'>Logout</button>}
                </nav>
            </div>
        </div>
    );
};

export default Navbar;