import { createSlice } from '@reduxjs/toolkit'

const loadUser = () => {
  try {
    const data = localStorage.getItem('user')
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: loadUser() },
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload // { name, email }
    },
    logout: (state) => {
      state.user = null
    },
  },
})

export const { loginSuccess, logout } = authSlice.actions
export default authSlice.reducer