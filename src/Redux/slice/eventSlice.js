import {createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const initialState = {
    events:[],
    loading:false,
    error:null
}

const eventSlice = createSlice({
    name:"events",
    initialState,

    reducers:{

    }
})

export default eventSlice.reducer