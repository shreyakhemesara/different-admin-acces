
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Fix 1: Better error handling in async thunk
export const product = createAsyncThunk("product", async (userData, { rejectWithValue }) => {
    try {
        const res = await axios.get("http://localhost:5000/product", {
            headers: {
                Authorization: `Bearer ${userData.token}`,
                user: JSON.stringify({
                    email: userData.email,
                    password: userData.password,
                }),
            },
        });
        return res.data;
    } catch (err) {
        // Use rejectWithValue for proper error handling
        return rejectWithValue(err.response?.data?.message || "Error");
    }
});

const initialState = {
    userAuth: false,
    data: {},
    role: "",
    token: "",
    loading: false,
    error: null,
};

export const loginSlice = createSlice({
    name: "login", // Fix 2: Changed from "loginUser" to match your store config
    initialState,
    reducers: {
        settoken: (state, action) => {
            console.log("token", action.payload);
            state.token = action.payload;
        },
        setrole: (state, action) => {
            console.log("role", action.payload);
            state.role = action.payload;
        },
        setData: (state, action) => {
            console.log("data", action.payload);
            state.data = action.payload;
        },
        setUserAuthF: (state) => {
            state.userAuth = false;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(product.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(product.fulfilled, (state, action) => {
                console.log("Action 2", action.payload);
                state.loading = false;
                if (action.payload !== "unauthorized") {
                    state.userAuth = true;
                }
            })
            .addCase(product.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.userAuth = false;
            });
    },
});

export const { settoken, setData, setUserAuthF, setrole } = loginSlice.actions;
export default loginSlice.reducer;