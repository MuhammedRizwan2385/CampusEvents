import { configureStore } from '@reduxjs/toolkit'

import eventReducer from './slice/eventSlice'
import registrationReducer from './slice/registrationSlice'

export const store = configureStore({
    reducer: {
        events: eventReducer,
        registrations: registrationReducer
    }
})