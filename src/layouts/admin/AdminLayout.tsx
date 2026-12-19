import { Outlet } from "react-router-dom";

import AdminSidebar from "./AdminSidebar";

import AdminHeader from "./AdminHeader";


export default function AdminLayout() {

    return (

        <div className="min-h-screen flex bg-[#f5f7f8]">

            <AdminSidebar />

            <div className="flex-1 min-w-0">

                <AdminHeader />

                <main className="p-6 lg:p-8">

                    <Outlet />

                </main>

            </div>

        </div>

    );

}