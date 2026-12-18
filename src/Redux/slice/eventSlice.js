
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const API_URL = 'http://localhost:3000/events'

// Fetch all events from JSON Server
export const fetchEvents = createAsyncThunk(
    'events/fetchEvents',
    async () => {
        const response = await fetch(API_URL)

        if (!response.ok) {
            throw new Error('Failed to fetch events')
        }

        return await response.json()
    }
)

// Add a new event to JSON Server
export const addEvent = createAsyncThunk(
    'events/addEvent',
    async (newEvent) => {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newEvent)
        })

        if (!response.ok) {
            throw new Error('Failed to add event')
        }

        return await response.json()
    }
)


// Update an existing event
export const updateEvent = createAsyncThunk(
    'events/updateEvent',
    async (updatedEvent) => {
        const response = await fetch(
            `${API_URL}/${updatedEvent.id}`,
            {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updatedEvent)
            }

        )

        if (!response.ok) {
            throw new Error('Failed to update event')
        }

        return await response.json()
    }
)

// Delete an existing event
export const deleteEvent = createAsyncThunk(
    'events/deleteEvent',
    async (eventId) => {
        const response = await fetch(`${API_URL}/${eventId}`, {
            method: 'DELETE'
        })

        if (!response.ok) {
            throw new Error('Failed to delete event')
        }

        return eventId
    }
)


const initialState = {
    events: [],
    loading: false,
    error: null
}

const eventSlice = createSlice({
    name: 'events',
    initialState,

    reducers: {},

    extraReducers: (builder) => {
        builder

            // API request started
            .addCase(fetchEvents.pending, (state) => {
                state.loading = true
                state.error = null
            })

            // API request successful
            .addCase(fetchEvents.fulfilled, (state, action) => {
                state.loading = false
                state.events = action.payload
            })

            // API request failed
            .addCase(fetchEvents.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

            .addCase(addEvent.pending, (state) => {
                state.loading = true
                state.error = null
            })

            .addCase(addEvent.fulfilled, (state, action) => {
                state.loading = false
                state.events.push(action.payload)
            })

            .addCase(addEvent.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

            // Update event - API request started
            .addCase(updateEvent.pending, (state) => {
                state.loading = true
                state.error = null
            })

            // Update event - API request successful
            .addCase(updateEvent.fulfilled, (state, action) => {
                state.loading = false

                const index = state.events.findIndex(
                    (event) => event.id === action.payload.id
                )

                if (index !== -1) {
                    state.events[index] = action.payload
                }
            })

            // Update event - API request failed
            .addCase(updateEvent.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

            // Delete event - API request started
            .addCase(deleteEvent.pending, (state) => {
                state.loading = true
                state.error = null
            })

            // Delete event - API request successful
            .addCase(deleteEvent.fulfilled, (state, action) => {
                state.loading = false

                state.events = state.events.filter(
                    (event) => event.id !== action.payload
                )
            })

            // Delete event - API request failed
            .addCase(deleteEvent.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
    }
})

export default eventSlice.reducer
