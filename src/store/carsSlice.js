import { createSlice } from '@reduxjs/toolkit'
import cars from '../data/cars'

const carsSlice = createSlice({
  name: 'cars',
  initialState: {
    cars: cars,
    selectedCar: null,
  },
  reducers: {
    setSelectedCar: (state, action) => {
      state.selectedCar = action.payload
    },
  },
})

export const { setSelectedCar } = carsSlice.actions
export default carsSlice.reducer
