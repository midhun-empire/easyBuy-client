import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type {
    AuthState,
    Account
} from "../types/auth.types";


const initialState: AuthState = {

    account: null,
    accessToken: null,
    isAuthenticated: false,
    isInitializing: true

};


const authSlice = createSlice({

    name: "auth",

    initialState,

    reducers: {

        setCredentials: (
            state,
            action: PayloadAction<{
                account: Account;
                accessToken: string;
            }>
        ) => {

            state.account = action.payload.account;

            state.accessToken =
                action.payload.accessToken;

            state.isAuthenticated = true;

            state.isInitializing = false;

        },

        clearCredentials: (state) => {

            state.account = null;

            state.accessToken = null;

            state.isAuthenticated = false;

            state.isInitializing = false;

        }

    }

});


export const {
    setCredentials,
    clearCredentials
} = authSlice.actions;


export default authSlice.reducer;