import { createContext, useEffect, useReducer } from "react";
import axios from '../helpers/axios';
const AuthContext = createContext();

const AuthReducer = (state, action) => {
    switch(action.type){
        case "LOGIN":
            localStorage.setItem('user', JSON.stringify(action.payload));
            return { user: action.payload };
        case "LOGOUT":
            localStorage.removeItem('user');
            return { user: null };
        default:
            return state
    }
}

export const AuthProvider = ({ children }) => {

    let [state, dispatch] = useReducer(AuthReducer , {
        user : null
    })

    useEffect(() => {
        axios.get('api/users/me').then(response => {
            let user = response.data
            console.log(user);
            if(user){
                dispatch({type: "LOGIN", payload: user});
            }else{
                dispatch({type: "LOGOUT"});
            }
        }).catch(error => {
            console.log(error);
            dispatch({type: "LOGOUT"});
        });
    }, []);

    return (
        <AuthContext.Provider value={{...state, dispatch}}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;