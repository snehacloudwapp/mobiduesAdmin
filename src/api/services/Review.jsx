import api from "../Axios";
import { EndPoint } from "../EndPoint";


export const getReview = async () => {
    try {
        let response = await api.get(EndPoint.REVIEW.GETREVIEW);
        return response
    } catch (error) {
        console.log("reviewdata not found", error);
        throw (error)
    }
}
export const getSingleReview = async (id) => {
    try {
        let response = await api.get(EndPoint.REVIEW.GETSINGLEREVIEW(id));
        return response
    } catch (error) {
        console.log("reviewdata not found", error);
        throw (error)
    }
}