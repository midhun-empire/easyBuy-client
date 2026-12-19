import { StrictMode } from "react";

import { createRoot } from "react-dom/client";

import { Provider } from "react-redux";

import { store } from "./app/store/store";

import { Toaster } from "sonner";

import AuthProvider from "./app/providers/AuthProvider";

import App from "./app/App";

import "./styles/globals.css";


createRoot(
    document.getElementById("root")!
).render(

    <StrictMode>

        <Provider store={store}>

            <AuthProvider>

                <App />
                
                  <Toaster
                    position="top-right"
                    richColors
                    closeButton
                    duration={3500}
                    theme="light"
                />

            </AuthProvider>

        </Provider>

    </StrictMode>

);