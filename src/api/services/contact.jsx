import api from "../Axios"
import { EndPoint } from "../EndPoint";

export const getContact = async () => {
    try {
        let res = await api.get(EndPoint.CONTACT.GETCONTACT)
        return (res.data.data)
    } catch (error) {

        console.log(error)
        throw error;
    }
}

export const getContactById = async (id) => {
    try {
        const res = await api.get(EndPoint.CONTACT.GETCONTACTBYID(id));
        return (res.data.data)
    } catch (error) {
        console.log(error)
        throw error;

    }
}


export const deleteContactById = async (id) => {
    try {
        const res = await api.post(EndPoint.CONTACT.DELETECONTACTBYID(id));
        return (res.data.data)
    } catch (error) {
        console.log(error)
        throw error;

    }
}