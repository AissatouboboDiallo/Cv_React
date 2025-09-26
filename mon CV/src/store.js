import {configureStore} from '@reduxjs/toolkit'
import sideSlice from './features/sidebar'
import contentSlice from './features/content'

export const store = configureStore({
    reducer:{
        sideSlice ,
        contentSlice ,
    }
})