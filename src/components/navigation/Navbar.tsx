import { Link } from "react-router-dom";

import {
    ShoppingBasket,
    ShoppingCart,
    Bell
} from "lucide-react";

import {
    useAppSelector
} from "../../app/store/hooks";

import ProfileDropdown from "./ProfileDropdown";


export default function Navbar() {

    const {
        isAuthenticated,
        isInitializing
    } = useAppSelector(state => state.auth);


    return (

        <header className="bg-white border-b border-gray-100">

            <nav className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between gap-4">

                {/* Logo */}

                <Link
                    to="/"
                    className="flex items-center gap-2 text-green-600 font-bold text-2xl"
                >

                    <ShoppingBasket size={28} />

                    EasyBuy

                </Link>


                {/* Navigation */}

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">

                    <Link to="/">
                        Home
                    </Link>

                    <a href="/#categories">
                        Categories
                    </a>

                    <a href="/#shops">
                        Stores
                    </a>

                    <a href="/#deals">
                        Explore
                    </a>

                </div>


                {/* Authentication section */}

                <div className="flex items-center gap-5">

                    {isInitializing ? (

                        <div className="w-24 h-9 rounded-lg bg-gray-100 animate-pulse" />

                    ) : isAuthenticated ? (

                        <>

                            {/* Notifications */}

                            <Link
                                to="/notifications"
                                aria-label="Notifications"
                                className="relative text-gray-700 hover:text-green-600"
                            >

                                <Bell size={23} />

                            </Link>


                            {/* Shopping Cart */}

                            <Link
                                to="/cart"
                                aria-label="Shopping cart"
                                className="relative text-gray-700 hover:text-green-600"
                            >

                                <ShoppingCart size={23} />

                            </Link>


                            {/* Profile */}

                            <ProfileDropdown />

                        </>

                    ) : (

                        <>

                            <Link
                                to="/login"
                                className="border border-green-600 text-green-600 px-5 py-2 rounded-lg text-sm font-medium"
                            >

                                Login

                            </Link>


                            <Link
                                to="/register"
                                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg text-sm font-medium"
                            >

                                Sign Up

                            </Link>

                        </>

                    )}

                </div>

            </nav>

        </header>

    );

}