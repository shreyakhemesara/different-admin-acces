'use client'
import { useRouter } from 'next/navigation';
import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { setMainAdminAuth } from '../redux/features/admin';
import axios from 'axios';

const MainAdmin = () => {
    const dispatch = useDispatch();
    const router = useRouter();

    const { allUser } = useSelector((state) => state.admin);
    console.log("allUser from store:", allUser);

    const [updateData, setUpdateData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    // Initialize updateData when allUser changes
    useEffect(() => {
        if (allUser && Array.isArray(allUser) && allUser.length > 0) {
            setUpdateData(allUser.map((user) => ({ ...user })));
        } else {
            setUpdateData([]);
        }
    }, [allUser]);

    const handleLogout = () => {
        dispatch(setMainAdminAuth()); // resets mainAdminAuth
        router.push("/");
    };

    const handleRoleChange = (index, value) => {
        const changedValue = [...updateData];
        changedValue[index].role = value;
        setUpdateData(changedValue);
        console.log(`User ${changedValue[index].userName} role changed to: ${value}`);
    };

    const handleSubmit = async () => {
        setIsLoading(true);

        try {
            console.log("Submitting updateData:", updateData);

            if (!updateData || updateData.length === 0) {
                alert("No users to update");
                return;
            }

            // Send all user data with their current roles
            const res = await axios.post(
                "http://localhost:5000/api/admin/user-adminrole",
                updateData,
                {
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    timeout: 10000
                }
            );

            console.log("main admin response", res.data);
            alert(res.data.message || "Roles updated successfully");

        } catch (err) {
            console.error("Submit error:", err);

            if (err.code === 'ERR_NETWORK') {
                alert("Cannot connect to server. Please check if backend is running on port 5000.");
            } else if (err.response?.status === 404) {
                alert("API endpoint not found. Check your backend routes.");
            } else if (err.response?.data?.message) {
                alert(err.response.data.message);
            } else {
                alert("An error occurred while updating user roles");
            }
        } finally {
            setIsLoading(false);
        }
    };

    // Show loading or empty state
    if (!allUser || !Array.isArray(allUser)) {
        return (
            <div className="min-h-screen bg-gradient-to-r from-slate-900 via-gray-900 to-black text-white py-10 px-6 flex justify-center items-center">
                <div className="text-center">
                    <h2 className="text-2xl text-cyan-400 mb-4">Loading Users...</h2>
                    <button
                        onClick={handleLogout}
                        className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold py-3 px-8 rounded-full"
                    >
                        Logout
                    </button>
                </div>
            </div>
        );
    }

    if (allUser.length === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-r from-slate-900 via-gray-900 to-black text-white py-10 px-6 flex justify-center items-center">
                <div className="text-center">
                    <h2 className="text-2xl text-cyan-400 mb-4">No Users Found</h2>
                    <p className="text-gray-300 mb-6">There are no users to display in the admin dashboard.</p>
                    <button
                        onClick={handleLogout}
                        className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold py-3 px-8 rounded-full"
                    >
                        Logout
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-r from-slate-900 via-gray-900 to-black text-white py-10 px-6 flex justify-center items-start">
            <div className="w-full max-w-4xl bg-white/10 backdrop-blur-2xl rounded-3xl p-10 shadow-[0_0_30px_rgba(0,255,255,0.1)]">
                <h1 className="text-4xl font-bold text-cyan-400 text-center mb-10">
                    Main Admin Dashboard
                </h1>

                <div className="mb-6 text-center">
                    <p className="text-gray-300">Total Users: {updateData.length}</p>
                </div>

                <div className="grid gap-6">
                    {updateData.map((item, index) => (
                        <div
                            key={item._id || item.id || index}
                            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:shadow-xl transition duration-300"
                        >
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div className="flex flex-col gap-1">
                                    <span className="text-cyan-300 font-semibold text-xl">
                                        {item.userName || 'N/A'}
                                    </span>
                                    <span className="text-gray-300 text-sm">{item.email || 'N/A'}</span>
                                    <span className="text-gray-400 text-xs">
                                        Current Role: <span className="text-cyan-200">{item.role || 'user'}</span>
                                    </span>
                                </div>

                                <div className="flex items-center gap-6">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name={`role${index}`}
                                            value="admin"
                                            checked={updateData[index]?.role === 'admin'}
                                            className="accent-cyan-400"
                                            onChange={() => handleRoleChange(index, "admin")}
                                            disabled={isLoading}
                                        />
                                        <span className="text-sm">Admin</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name={`role${index}`}
                                            value="user"
                                            checked={updateData[index]?.role === 'user'}
                                            className="accent-cyan-400"
                                            onChange={() => handleRoleChange(index, "user")}
                                            disabled={isLoading}
                                        />
                                        <span className="text-sm">User</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center flex justify-center gap-6">
                    <button
                        onClick={handleSubmit}
                        disabled={isLoading}
                        className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-gray-600 disabled:cursor-not-allowed text-black font-semibold text-lg py-3 px-8 rounded-full shadow-lg transition-all duration-300"
                    >
                        {isLoading ? "Updating..." : "Submit Changes"}
                    </button>
                    <button
                        onClick={handleLogout}
                        disabled={isLoading}
                        className="bg-red-500 hover:bg-red-400 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold text-lg py-3 px-8 rounded-full shadow-lg transition-all duration-300"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MainAdmin;