import { configureStore } from '@reduxjs/toolkit'
import counterReducer from "./CountSlice"
export const store = configureStore({



reducer :{


count : counterReducer



}

})