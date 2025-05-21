import { useState } from "react";
import Link from "next/link";
import { FaBell, FaUserCircle } from "react-icons/fa";

export default function AdminNavbar() {
    const [notifications, setNotifications] = useState(3);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    //   return (
    // <header className="mb-6 w-full h-16 bg-blue-300 text-black flex items-center justify-between px-6 shadow-lg fixed top-0 left-0 z-50">
    //   {/* Left side: Admin Dashboard */}
    //   <div className="flex items-center space-x-6">
    //     <h2 className="text-2xl font-bold">Admin Dashboard</h2>
    //   </div>

    //   {/* Center: Navigation links (stacked on mobile) */}
    //   <nav className="hidden md:flex items-center space-x-8">
    //     <Link href="/dashboard/admin" className="text-black-200 hover:text-white transition duration-300">
    //       Home
    //     </Link>
    //     <Link href="/dashboard/admin/users" className="text-black-200 hover:text-white transition duration-300">
    //       Manage Users
    //     </Link>
    //     <Link href="/dashboard/admin/roles" className="text-black-200 hover:text-white transition duration-300">
    //       Manage Roles
    //     </Link>
    //     <Link href="/dashboard/admin/settings" className="text-black-200 hover:text-white transition duration-300">
    //       Platform Settings
    //     </Link>
    //     <Link href="/login" className="text-black-200 hover:text-white transition duration-300">
    //       Logout
    //     </Link>
    //   </nav>

    //   {/* Right side: Notifications and User Avatar */}
    //   <div className="flex items-center space-x-4">
    //     {/* Notifications Icon */}
    //     <div className="relative">
    //       <FaBell className="text-3xl cursor-pointer" />
    //       {notifications > 0 && (
    //         <span className="absolute left-4 bottom-4 bg-red-600 text-white text-xs rounded-full px-2 py-1">{notifications}</span>
    //       )}
    //     </div>

    //     {/* User Avatar */}
    //     <Link href="/dashboard/admin/profile">
    //       <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center cursor-pointer">
    //         <FaUserCircle className="text-3xl text-gray-700" />
    //       </div>
    //     </Link>
    //   </div>

    //   {/* Mobile Hamburger Menu */}
    //   <div className="md:hidden flex items-center">
    //     <button className="text-black" onClick={toggleMenu}>
    //       {/* Mobile hamburger icon */}
    //       &#9776;
    //     </button>
    //   </div>

    //   {/* Mobile Menu (show when menu is open) */}
    //   <div
    //     className={`md:hidden ${isMenuOpen ? "block" : "hidden"} absolute top-16 left-0 w-full bg-blue-300 p-6`}
    //   >
    //     <nav className="space-y-4">
    //       <ul className="space-y-3">
    //         <li>
    //           <Link href="/dashboard/admin" className="text-black-500 hover:text-white transition duration-300">
    //             Home
    //           </Link>
    //         </li>
    //         <li>
    //           <Link href="/dashboard/admin/users" className="text-black-500 hover:text-white transition duration-300">
    //             Manage Users
    //           </Link>
    //         </li>
    //         <li>
    //           <Link href="/dashboard/admin/roles" className="text-black-500 hover:text-white transition duration-300">
    //             Manage Roles
    //           </Link>
    //         </li>
    //         <li>
    //           <Link href="/dashboard/admin/settings" className="text-black-500 hover:text-white transition duration-300">
    //             Platform Settings
    //           </Link>
    //         </li>
    //         <li>
    //           <Link href="/login" className="text-black-200 hover:text-white transition duration-300">
    //             Logout
    //           </Link>
    //         </li>
    //       </ul>
    //     </nav>
    //   </div>
    // </header>
    return (
        <div className="w-64 bg-indigo-800 text-white p-4 hidden md:block">
            <div className="flex items-center space-x-2 p-4 mb-8">
                <MedicalIcon className="h-8 w-8" />
                <span className="text-xl font-bold">MediAdmin</span>
            </div>

            <nav>
                <NavItem icon={<UsersIcon />} text="User Management" active />
                <NavItem icon={<VerifyIcon />} text="Verification Center" />
                <NavItem icon={<AdminIcon />} text="Admin Management" />
                <NavItem icon={<ChatIcon />} text="Messaging" />
                <NavItem icon={<LogsIcon />} text="System Logs" />
            </nav>
        </div>
        // );
    );
}
