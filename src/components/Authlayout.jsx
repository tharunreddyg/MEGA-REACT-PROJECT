import react,{useState,useEffect} from 'react';
import {useSelector} from 'react-redux';
import {useNavigate} from 'react-router-dom';

export default function protection({
    children, authentication=true}){
        const navigate=useNavigate();
        const [loader,setLoader]=useState(true);
        const authStatus=useSelector(state=>state.authStatus);
        useEffect(()=>{
            if(authentication && !authStatus){
                navigate('/login');
            }else if(!authentication && authStatus!==authentication){
                navigate('/');
            }
            setLoader(false);
        },[authStatus,navigate,authentication]);
        return loader?<h1>Loading...</h1>:<>{children}</>
    }