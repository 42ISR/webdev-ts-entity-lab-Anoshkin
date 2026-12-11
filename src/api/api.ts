import { create } from "axios";
import type{ IPeglinOrbs,  IStrapiResponse } from "../types";



export const API_URL = import.meta.env.VITE_API_URL
const API_TOKEN = import.meta.env.VITE_API_TOKEN

const apiInstance = create ({
    baseURL: API_URL + "/api",
    headers: {
        Authorization: `Bearer ${API_TOKEN}`,
    },
})

const getPeglinOrbs = async () => {
    const res = await apiInstance.get<IStrapiResponse<IPeglinOrbs>>("/peglin-orbs-kds", {
        params: {
            populate: "*"
        }
    })


    console.log(res.data)
    return res.data
}

export const api = { getPeglinOrbs }