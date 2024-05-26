import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  initializing: true,
  isVerified: false,
  openSideBarDrawer: false,
  openSupportDeskDrawer: false,
  openUserActionCenterDrawer: false,
  canNavigateHome: true
};

const app = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setInitializing: (state, action) => {
      state.initializing = action.payload;
    },
    setOpenSideBarDrawer: (state, action) => {
      state.openSideBarDrawer = action.payload;
    },
    setCanNavigateHome: (state, action) => {
      state.canNavigateHome = action.payload;
    },
    setOpenUserActionCenterDrawer: (state, action) => {
      state.openUserActionCenterDrawer = action.payload;
    },
    setOpenSupportDeskDrawer: (state, action) => {
      state.openSupportDeskDrawer = action.payload;
    }
  }
});

export default app.reducer;
export const { setInitializing, setOpenSideBarDrawer, setCanNavigateHome, setOpenUserActionCenterDrawer, setOpenSupportDeskDrawer } =
  app.actions;
