import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    token: null,
    user: null,
}

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setCredentials: (state, action) => {
            state.token = action.payload.token,
            state.user = action.payload.user
        }
    }
})

export const { setCredentials } = userSlice.actions
export default userSlice.reducer