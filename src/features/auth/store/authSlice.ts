import {
    createSlice,
    type PayloadAction
} from "@reduxjs/toolkit";

import type {
    AuthSession,
    AuthState,
    CredentialsPayload,
    Role
} from "../types/auth.types";


const createInitialSession = (): AuthSession => ({

    account: null,

    accessToken: null,

    isAuthenticated: false,

    isInitializing: true

});


const initialState: AuthState = {

    USER: createInitialSession(),

    ADMIN: createInitialSession(),

    VENDOR: createInitialSession(),

    DELIVERY_AGENT: createInitialSession()

};


const authSlice = createSlice({

    name: "auth",

    initialState,

    reducers: {


        setCredentials: (
            state,
            action: PayloadAction<CredentialsPayload>
        ) => {

            const { account, accessToken } =
                action.payload;

            const role = account.role;


            state[role] = {

                account,

                accessToken,

                isAuthenticated: true,

                isInitializing: false

            };

        },


        clearCredentials: (
            state,
            action: PayloadAction<Role>
        ) => {

            const role = action.payload;


            state[role] = {

                account: null,

                accessToken: null,

                isAuthenticated: false,

                isInitializing: false

            };

        },


        setInitializing: (

            state,

            action: PayloadAction<{

                role: Role;

                isInitializing: boolean;

            }>

        ) => {

            const { role, isInitializing } =
                action.payload;

            state[role].isInitializing =
                isInitializing;

        }

    }

});


export const {

    setCredentials,

    clearCredentials,

    setInitializing

} = authSlice.actions;


export default authSlice.reducer;