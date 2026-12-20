import { StrictMode } from "react";

import { createRoot } from "react-dom/client";

import { Provider } from "react-redux";

import { Toaster } from "sonner";

import App from "./app/App";

import { store } from "./app/store/store";

import AuthProvider from "./app/providers/AuthProvider";

import QueryProvider from "./app/providers/QueryProvider";

import "./styles/globals.css";


createRoot(
    document.getElementById("root")!
).render(

    <StrictMode>

        <Provider store={store}>

            <QueryProvider>

                <AuthProvider>

                    <App />

                </AuthProvider>

                <Toaster

                    position="top-right"

                    richColors

                    closeButton

                    duration={3500}

                />

            </QueryProvider>

        </Provider>

    </StrictMode>

);