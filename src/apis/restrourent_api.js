import { API_Handler } from "../settings/API_Handler";

export const restrourent_API = {
    getRestrourentData: async () => await API_Handler.get('/restaurants')
}