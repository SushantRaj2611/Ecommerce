import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './cartSlice'
import authReducer from './authSlice'

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
  },
})

store.subscribe(() => {
  try {
    const state = store.getState()
    localStorage.setItem('cartItems', JSON.stringify(state.cart.items))

    if (state.auth.user) {
      localStorage.setItem('user', JSON.stringify(state.auth.user))
    } else {
      localStorage.removeItem('user')
    }
  } catch {
    // storage blocked ho to ignore karo
  }
})