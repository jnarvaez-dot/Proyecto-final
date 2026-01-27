import {API_KEY, BASE_URL} from "@/constants/base_url";
import axios from "axios";

export const apiMovieInstance = axios.create({
    baseURL: BASE_URL,
    headers:{
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
    }
})