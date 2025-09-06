import { API_Handler } from "../settings/API_Handler";

export const Login_API = {
    login: async (Request) => await API_Handler.post('/auth/login', ),

}