import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import feedReducer from "./feedSlice";
import ConnectionsReducer from "./connectionSlice";
import requestsReducer from "./requestsSlice.js";


const store =  configureStore({
    reducer:{
        user: userReducer,
        feed: feedReducer,
        connections: ConnectionsReducer,
        requests: requestsReducer
    }
});

export default store;