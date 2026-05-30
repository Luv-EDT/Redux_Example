import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from './Components/NavBar';
import MainPage from './Components/MainPage';
import CartPage from './Components/CartPage';
import store from './Components/Store/Store';
import React from 'react';
import { Provider } from 'react-redux'
import FeatureTestPage from './Components/FeatureTestPage';

function App() {
  return (

    <div className="App">
      {/* Provider comes at the topmost of the ladder, even above BrowserRouter  */}
      <Provider store={store}>
        <BrowserRouter>
          <NavBar />
          <Routes>
            <Route path="/" element={
              <MainPage />
            } />
            <Route path="/Cartpage" element={
              <CartPage />
            } />
            <Route path="/FeatureTestPage" element={
              <FeatureTestPage />
            } />
          </Routes>
        </BrowserRouter>
      </Provider>
    </div>

  );
}

export default App;

