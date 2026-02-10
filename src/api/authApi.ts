import axios from "axios";

const BASE_URL=process.env.NEXT_PUBLIC_API_URL

export const registerUser=async(data:any)=>{
    try {
        const res=await axios.post(`${BASE_URL}/auth/register`,data);
        return res
        
    } catch (error) {
        console.log(error)
        
    }
}

export const loginUser=async(data:any)=>{
    try {
        const res=await axios.post(`${BASE_URL}/auth/login`,data);
        return res
        
    } catch (error) {
        
    }

}