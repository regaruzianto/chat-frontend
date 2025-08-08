import axios from "axios";
import type { LoginSchema, RegisterSchema } from "./AuthSchema";



const urlAPI = "http://localhost:8080"


export const userLogin = async (data : LoginSchema) => {
    
    try {
        const res = await axios.post(`${urlAPI}/login`, data)

        // check error respon body
        if(res.data.status == "error"){
            return{ success: false, error : res.data.error}
        }
        
        return{success : true, data :res.data};

    }catch (error : any) {
        // check error networks
        if(error.response){
            console.log(error.response.data);
            return{ success : false, error : error.response.data?.error || "login failed"}
        }

        console.error(error);
        return { success: false, error: "Network error or server unreachable" };
    }
    
}

export const userRegister = async (data: RegisterSchema) => {
    try{
        const res = await axios.post(`${urlAPI}/register`, data);

        if(res.data.status == "error"){
            return{ success: false, error: res.data.error};
        }

        return{ success: true, data : res.data};
    }catch (error: any) {
        if(error.response){
            console.error(error)
            return{success: false, error: error.response.data?.error || "register failed"}
        }
        return{success: false, error: "Network error or server unreachable" };
    }
}


