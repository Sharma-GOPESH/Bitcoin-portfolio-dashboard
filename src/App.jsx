import React from 'react'
import './App.css'
import Dashboard from './Dashboard'
import Transactions from './Transactions'
import { Route, Routes } from 'react-router-dom'
import  { useState, useEffect , createContext , useContext } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import axios from 'axios';
import {TransactionProvider} from "./transactioncontext.jsx"


function App() {
  return (
    <>
  <TransactionProvider>
  <Routes>
  <Route path='/' element={<Dashboard/>} />
  <Route path='/Transactions' element={<Transactions/>} />
    </Routes>
    </TransactionProvider>
    </>
    
  )
}

export default App
