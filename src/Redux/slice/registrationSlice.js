import { createSlice } from '@reduxjs/toolkit'

const registrationSlice = createSlice({
    name: 'registrations',

    initialState: {
        registrations: [],
        loading: false,
        error: null
    },

    reducers: {}
})

export default registrationSlice.reducer