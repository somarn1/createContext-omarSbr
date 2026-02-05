import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="w-full bg-black text-white px-6 py-4 flex items-center justify-between">

            <div className="flex items-center gap-8">
                <h1 className="text-xl font-bold text-red-600">
                    MOVIE<span className="text-white">4U</span>
                </h1>

                <div className="hidden md:flex gap-6 text-sm ">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? "text-white font-semibold" : "text-gray-400"
                        }
                    >
                        Home
                    </NavLink>

                    <NavLink to="/movie/" className="text-gray-400 hover:text-white "
                    >
                        Movies
                    </NavLink>


                </div>
            </div>

            <div className="flex items-center gap-4">

                <div className="relative hidden sm:block">
                    <input
                        type="text" placeholder="Search..."
                        className="bg-zinc-900 text-sm px-4 py-2 rounded-full outline-none focus:ring-2 focus:ring-red-600"
                    />
                </div>

                <div className="w-9 h-9 rounded-full overflow-hidden border border-gray-600 cursor-pointer">
                    <img
                        src=''
                        alt=""
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
