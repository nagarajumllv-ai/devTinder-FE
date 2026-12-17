import { createSlice } from "@reduxjs/toolkit";

const feedSlice = createSlice({
    name: 'feed',
    initialState: null,
    reducers:{
        addFeed: (state,action)=>action.payload,
        removeUser: (state,action)=>{
            const users = state.filter(u=>u._id !== action.payload);
            return users
        }
    }
});

export default feedSlice.reducer;

export const {addFeed, removeUser} = feedSlice.actions;