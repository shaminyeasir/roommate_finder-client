import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { AuthContext } from '../contexts/AuthContext';
import { auth } from '../firebase.init';
import { onAuthStateChanged } from 'firebase/auth';

const Header = () => {
    const { LogoutUser, user } = useContext(AuthContext);
    console.log(user)


    onAuthStateChanged(auth, (user) => {
        if (user) {
            console.log("User email:", user.email);
            console.log("User display name:", user.displayName);
            console.log("User photoURL:", user.photoURL);
        } else {
            console.log("No user is signed in.");
        }
    });

    const navigate = useNavigate();

    const handleLogOut = () => {
        LogoutUser();
        navigate('/');

    }
    return (
        // <div className='flex justify-between items-center px-[160px] bg-gray-100 py-[24px]'>
        //     <div className='flex flex-col gap-[16px]'>

        //         <h1 id='Nav_title' className='-mb-5 text-[32px] font-[800] test-[#0F0F0FCC]'>Roommate<br></br><span className='text-orange-400'>Finder</span></h1>

        //     </div>
        //     <div>
        //         <ul className='flex flex-col md:flex-row justify-center items-center gap-[24px] text-[18px] font-[500] text-[#0F0F0FB3]'>
        //             <li className='hover:bg-gray-300 p-[8px] rounded-[4px]'><NavLink className={({ isActive }) => isActive && 'font-[700] border-b-4 pb-[5px]'} to={'/'}>Home</NavLink></li>
        //             <li className='hover:bg-gray-300 p-[8px] rounded-[4px]'><NavLink className={({ isActive }) => isActive && 'font-[700] border-b-4 pb-[5px]'} to={'/addroommate'}>Add to Find Roommate</NavLink></li>
        //             <li className='hover:bg-gray-300 p-[8px] rounded-[4px]'><NavLink className={({ isActive }) => isActive && 'font-[700] border-b-4 pb-[5px]'} to={'/browselisting'}>Browse Listing</NavLink></li>
        //             <li className='hover:bg-gray-300 p-[8px] rounded-[4px]'><NavLink className={({ isActive }) => isActive && 'font-[700] border-b-4 pb-[5px]'} to={'/mylistings'}>My Listings</NavLink></li>
        //         </ul>
        //     </div>
        //     <div className='flex items-center gap-[20px]'>
        //         {
        //             user && (
        //                 <div className="relative group w-16 h-16">
        //                     <img
        //                         className="w-16 h-16 rounded-full object-cover"
        //                         src={user.photoURL}
        //                         alt="User Image"
        //                     />
        //                     <div className="absolute mb-2 px-2 py-1 text-[14px] right-[80px] bottom-[1px] text-white bg-gray-800 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        //                         {user.displayName}
        //                     </div>
        //                 </div>
        //             )
        //         }
        //         <div className="flex gap-4">
        //             {user ? (
        //                 <button
        //                     onClick={handleLogOut}
        //                     className="bg-black text-white font-[600] rounded-[10px] text-[18px] py-[10px] px-[20px] hover:cursor-pointer"
        //                 >
        //                     Logout
        //                 </button>
        //             ) : (
        //                 <>
        //                     <NavLink
        //                         to="/login"
        //                         className="bg-black text-white font-[600] rounded-[10px] text-[18px] py-[10px] px-[20px] hover:cursor-pointer"
        //                     >
        //                         Login
        //                     </NavLink>
        //                     <NavLink
        //                         to="/register"
        //                         className="bg-black text-white font-[600] rounded-[10px] text-[18px] py-[10px] px-[20px] hover:cursor-pointer"
        //                     >
        //                         Signup
        //                     </NavLink>
        //                 </>
        //             )}
        //         </div>

        //     </div>
        // </div>
        <div className='flex flex-col lg:flex-row justify-between items-center px-4 sm:px-8 md:px-16 lg:px-[160px] bg-gray-100 py-6 gap-6 lg:gap-0'>
            <div className='flex flex-col gap-[16px] items-center lg:items-start'>
                <h1 id='Nav_title' className='-mb-5 text-[28px] sm:text-[32px] font-[800] test-[#0F0F0FCC] text-center lg:text-left'>
                    Roommate<br /><span className='text-orange-400'>Finder</span>
                </h1>
            </div>

            <div>
                <ul className='flex flex-col sm:flex-row justify-center items-center gap-[16px] sm:gap-[20px] md:gap-[24px] text-[16px] sm:text-[18px] font-[500] text-[#0F0F0FB3]'>
                    <li className='hover:bg-gray-300 p-[8px] rounded-[4px]'>
                        <NavLink className={({ isActive }) => isActive && 'font-[700] border-b-4 pb-[5px]'} to={'/'}>Home</NavLink>
                    </li>
                    <li className='hover:bg-gray-300 p-[8px] rounded-[4px]'>
                        <NavLink className={({ isActive }) => isActive && 'font-[700] border-b-4 pb-[5px]'} to={'/addroommate'}>Add to Find Roommate</NavLink>
                    </li>
                    <li className='hover:bg-gray-300 p-[8px] rounded-[4px]'>
                        <NavLink className={({ isActive }) => isActive && 'font-[700] border-b-4 pb-[5px]'} to={'/browselisting'}>Browse Listing</NavLink>
                    </li>
                    <li className='hover:bg-gray-300 p-[8px] rounded-[4px]'>
                        <NavLink className={({ isActive }) => isActive && 'font-[700] border-b-4 pb-[5px]'} to={'/mylistings'}>My Listings</NavLink>
                    </li>
                </ul>
            </div>

            <div className='flex flex-col sm:flex-row items-center gap-4'>
                {
                    user && (
                        <div className="relative group w-12 h-12 sm:w-16 sm:h-16">
                            <img
                                className="w-full h-full rounded-full object-cover"
                                src={user.photoURL}
                                alt="User Image"
                            />
                            <div className="absolute mb-2 px-2 py-1 text-[14px] right-[80px] bottom-[1px] text-white bg-gray-800 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                {user.displayName}
                            </div>
                        </div>
                    )
                }

                <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                    {user ? (
                        <button
                            onClick={handleLogOut}
                            className="bg-black text-white font-[600] rounded-[10px] text-[16px] sm:text-[18px] py-[8px] px-[16px] sm:py-[10px] sm:px-[20px] hover:cursor-pointer"
                        >
                            Logout
                        </button>
                    ) : (
                        <>
                            <NavLink
                                to="/login"
                                className="bg-black text-white font-[600] rounded-[10px] text-[16px] sm:text-[18px] py-[8px] px-[16px] sm:py-[10px] sm:px-[20px] hover:cursor-pointer"
                            >
                                Login
                            </NavLink>
                            <NavLink
                                to="/register"
                                className="bg-black text-white font-[600] rounded-[10px] text-[16px] sm:text-[18px] py-[8px] px-[16px] sm:py-[10px] sm:px-[20px] hover:cursor-pointer"
                            >
                                Signup
                            </NavLink>
                        </>
                    )}
                </div>
            </div>
        </div>

    );
};

export default Header;