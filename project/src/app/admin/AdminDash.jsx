'use client'
import { useRouter } from 'next/navigation';
import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setAdminAuthF } from '../redux/features/admin';
import axios from 'axios';

const AdminDash = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { onlyUser } = useSelector((state) => state.admin);

    const [updateData, setUpdateData] = useState([]);

    // Initialize updateData when onlyUser changes
    useEffect(() => {
        if (onlyUser && onlyUser.length > 0) {
            setUpdateData(onlyUser.map((user) => ({ ...user })));
        }
    }, [onlyUser]);

    const handleLogout = () => {
        dispatch(setAdminAuthF());
        router.push('/');
    }

    const handleRoleChange = (index, value) => {
        let changedValue = [...updateData];
        changedValue[index].role = value;
        setUpdateData(changedValue);
    }

    console.log('onlyUser:', onlyUser);
    console.log('updateData:', updateData);

    const handleSubmit = async () => {
        // Filter users who have been changed to admin role
        let changedToAdmin = updateData.filter((item) => item.role === 'admin');

        console.log("Users changed to admin:", changedToAdmin);

        try {
            if (changedToAdmin.length === 0) {
                alert("No user role changed to admin");
                return;
            }

            const res = await axios.post(
                "http://localhost:5000/api/admin/userrole",
                changedToAdmin
            );

            console.log('admin response', res.data.message);
            alert(res.data.message);

        } catch (err) {
            console.log(err);
            if (err.response?.data?.message) {
                alert(err.response.data.message);
            } else {
                alert("An error occurred while updating user roles");
            }
        }
    }

    // Debug: Check if onlyUser has data
    if (!onlyUser || onlyUser.length === 0) {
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
                    Admin Dashboard
                </h1>

                <div className="grid gap-6">
                    {updateData.map((item, index) => (
                        <div
                            key={item._id || index}
                            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:shadow-xl transition duration-300"
                        >
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div className="flex flex-col gap-1">
                                    <span className="text-cyan-300 font-semibold text-xl">
                                        {item.userName}
                                    </span>
                                    <span className="text-gray-300 text-sm">{item.email}</span>
                                    <span className="text-gray-400 text-xs">
                                        Current: {item.role}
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
                        className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold text-lg py-3 px-8 rounded-full shadow-lg transition-all duration-300"
                    >
                        Submit Changes
                    </button>
                    <button
                        onClick={handleLogout}
                        className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold text-lg py-3 px-8 rounded-full shadow-lg transition-all duration-300"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    )
}

export default AdminDash