import { createSlice } from "@reduxjs/toolkit";

export const commentsSlice=createSlice({
    name:"comments",
    initialState:{
        value:[]
    },
    reducers:{
        storeComments:(state,action)=>{
            state.value=action.payload
        }
    }
})

export const {storeComments}=commentsSlice.actions;
export default commentsSlice.reducer;