import api from "../Axios"
import { EndPoint } from "../EndPoint";

// add  faaq
export const Addfaq = async (data) => {
    try {
        let respone = await api.post(EndPoint.HOME.ADDFAQ, data);
        return respone.data;
    } catch (error) {
        console.error("Add FAQ failed:", error);
        throw error;
    }

}

// get faq
export const Getfaq = async () => {
    try {
        let respones = await api.get(EndPoint.HOME.GETFAQ);
        return respones.data.data;
    } catch (error) {
        console.error("fetch FAQ failed:", error);
        throw error;
    }
}

// delete 

export const Deletefaq = async (id) => {
    try {
        let response = await api.post(EndPoint.HOME.DELETEFAQ(id));
        return response;

    } catch (error) {
        console.error("Delete FAQ failed:", error);
        throw error;
    }
}

export const singleFaqGet = async (id) => {
    try {
        let response = await api.get(EndPoint.HOME.GETSINGLEFAQ(id));
        return response;

    } catch (error) {
        console.error("fetch single FAQ failed:", error);
        throw error;
    }
}
export const UpdateFaq = async (id, data) => {
    try {
        let response = await api.post(EndPoint.HOME.UPDATEFAQ(id), data);
        return response;
    } catch (error) {
        console.error("UPDATE FAQ failed:", error);
        throw error;
    }
}