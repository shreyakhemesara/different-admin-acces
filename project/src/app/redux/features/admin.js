import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const admin = createAsyncThunk('admin', async (userData, { rejectWithValue }) => {
    try {
        const res = await axios.get("http://localhost:5000/admin", {
            headers: {
                Authorization: `Bearer ${userData.token}`,
                user: JSON.stringify({
                    email: userData.email,
                    password: userData.password,
                })
            }
        });
        return res.data;
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || "Admin request failed");
    }
});

export const mainAdmin = createAsyncThunk('mainAdmin', async (userData, { rejectWithValue }) => {
    try {
        const res = await axios.get("http://localhost:5000/mainadmin", {
            headers: {
                Authorization: `Bearer ${userData.token}`,
                user: JSON.stringify({
                    email: userData.email,
                    password: userData.password,
                })
            }
        });
        return res.data;
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || "Main admin request failed");
    }
});

const initialState = {
    AdminAuth: false,
    mainAdminAuth: false,
    onlyUser: {},
    allUser: [], // ✅ should be array, not {}
    loading: false,
    error: null,
};

export const adminSlice = createSlice({
    name: 'admin',
    initialState,
    reducers: {
        setAdminAuth: (state) => {
            state.AdminAuth = false;
        },
        setMainAdminAuth: (state) => {
            state.mainAdminAuth = false;
        },
    },
    extraReducers: (builder) => {
        builder
            // Admin cases
            .addCase(admin.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(admin.fulfilled, (state, action) => {
                console.log("admin action", action.payload);
                state.loading = false;
                if (action.payload !== "unauthorized") {
                    state.AdminAuth = true;
                    state.onlyUser = action.payload.currentUser;
                }
            })
            .addCase(admin.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.AdminAuth = false;
            })
            // Main Admin cases
            .addCase(mainAdmin.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(mainAdmin.fulfilled, (state, action) => {
                console.log("mainAdmin action", action.payload);
                state.loading = false;
                if (action.payload !== "unauthorized") {
                    state.mainAdminAuth = true;
                    state.onlyUser = action.payload.currentUser;
                    state.allUser = action.payload.allUsers || []; // ✅ populate all users
                }
            })
            .addCase(mainAdmin.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.mainAdminAuth = false;
            });
    }
});

export const { setAdminAuth, setMainAdminAuth } = adminSlice.actions;
export default adminSlice.reducer;
