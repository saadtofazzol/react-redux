import { createSlice } from "@reduxjs/toolkit";


         
         
         
    export   const CountSlice = createSlice({

      name :"count",
      initialState: {value : 0},

      reducers :{


        incress : (state) => {
            state.value +=1
        },



        decress : (state) => {
             state.value -=1 ;
        }


      }


         })


export const {incress , decress} = createSlice.actions;
export default createSlice.reducer 
