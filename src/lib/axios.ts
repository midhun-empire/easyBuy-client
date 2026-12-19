import axios from "axios";

import { store } from "../app/store/store";


export const api = axios.create({

    baseURL:
        import.meta.env.VITE_API_BASE_URL ||
        "http://localhost:4001/api/v1",

    withCredentials: true,

    timeout: 15000,

    headers: {
        "Content-Type": "application/json"
    }

});


api.interceptors.request.use((config) => {

    const accessToken =
        store.getState().auth.accessToken;

    if (accessToken) {

        config.headers.Authorization =
            `Bearer ${accessToken}`;

    }

    return config;

});