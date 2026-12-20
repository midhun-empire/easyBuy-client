import axios from "axios";

import { store } from "../app/store/store";

import type {
    Role
} from "../features/auth/types/auth.types";


const baseURL =
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:4001/api/v1";


function createApiClient(role?: Role) {


    const client = axios.create({

        baseURL,

        withCredentials: true,

        timeout: 15000,

        headers: {

            "Content-Type": "application/json"

        }

    });


    if (role) {

        client.interceptors.request.use(config => {


            const accessToken =
                store.getState().auth[role].accessToken;


            if (accessToken) {

                config.headers.Authorization =
                    `Bearer ${accessToken}`;

            }


            return config;

        });

    }


    return client;

}


// Public authentication requests

export const publicApi = createApiClient();


// Customer requests

export const userApi = createApiClient("USER");


// Admin requests

export const adminApi = createApiClient("ADMIN");


// Vendor requests

export const vendorApi = createApiClient("VENDOR");


// Delivery agent requests

export const deliveryApi =
    createApiClient("DELIVERY_AGENT");


// Default customer API

export default userApi;