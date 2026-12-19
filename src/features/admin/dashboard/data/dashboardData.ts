import {
    Users,
    Store,
    Truck,
    Package,
    ShoppingBag,
    Navigation,
    Banknote,
    BellRing
} from "lucide-react";


export const dashboardStats = [

    {
        title: "Total Users",
        value: "12,540",
        growth: "+12%",
        icon: Users,
        variant: "default"
    },

    {
        title: "Total Stores",
        value: "842",
        growth: "+5%",
        icon: Store,
        variant: "default"
    },

    {
        title: "Total Agents",
        value: "312",
        growth: "+8%",
        icon: Truck,
        variant: "default"
    },

    {
        title: "Total Products",
        value: "45,200",
        growth: "+15%",
        icon: Package,
        variant: "default"
    },

    {
        title: "Total Orders",
        value: "3.1k",
        growth: "+10%",
        icon: ShoppingBag,
        variant: "default"
    },

    {
        title: "Active Deliveries",
        value: "148",
        growth: "Live",
        icon: Navigation,
        variant: "default"
    },

    {
        title: "Revenue",
        value: "₹2,45,000",
        growth: "+22%",
        icon: Banknote,
        variant: "success"
    },

    {
        title: "Pending Approvals",
        value: "13",
        growth: "Action Required",
        icon: BellRing,
        variant: "danger"
    }

];


export const weeklyAnalytics = [

    { day: "Mon", revenue: 18000, orders: 120 },

    { day: "Tue", revenue: 30000, orders: 220 },

    { day: "Wed", revenue: 23000, orders: 170 },

    { day: "Thu", revenue: 39000, orders: 310 },

    { day: "Fri", revenue: 28000, orders: 210 },

    { day: "Sat", revenue: 44000, orders: 380 },

    { day: "Sun", revenue: 32000, orders: 260 }

];


export const orderOverview = [

    {
        label: "Pending",
        count: 42,
        color: "#b7c3d8"
    },

    {
        label: "Processing",
        count: 86,
        color: "#94a3b8"
    },

    {
        label: "Out for Delivery",
        count: 114,
        color: "#22c55e"
    },

    {
        label: "Delivered",
        count: 2400,
        color: "#066b35"
    },

    {
        label: "Cancelled",
        count: 12,
        color: "#dc2626"
    }

];