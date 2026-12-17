import { createSlice } from "@reduxjs/toolkit";

const connectionSlice = createSlice({
    name: 'connections',
    initialState: null,
    reducers:{
        addConnections: (state,action)=>action.payload,
    }
});

export default connectionSlice.reducer;

export const {addConnections} = connectionSlice.actions;