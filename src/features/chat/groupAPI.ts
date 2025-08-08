import axios from "axios";

const urlAPI = "http://localhost:8080"

const token = localStorage.getItem('token')

export const getGroups = async () => {
    try {
        if (!token){console.log("token not found"); return null} 


        const res = await axios.get(`${urlAPI}/groups/all`, {
            headers : {
                Authorization : `Bearer ${token}`
            }
        });
        console.log(res.data);
        return res.data
    }catch(error){
        console.error(error);
        return null
    };
    
}