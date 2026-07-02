import axios from "axios";

export const api = axios.create({
    baseURL: 'http://localhost:7000/api',
    withCredentials: true
})
