import api from "../Axios";
import { EndPoint } from "../EndPoint";

export let login = async (payload) => {
    let response = await api.post(EndPoint.AUTH.LOGIN, payload);
    return response.data.data
}


export const SetAuth = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("admin", JSON.stringify(data));
};

export const LogOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
}