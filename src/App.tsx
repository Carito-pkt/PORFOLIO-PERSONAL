import { useState } from 'react'
import './App.css'
import { Nanvar } from './components/Nanvar'
import { MenuData } from './data/menuData'
import {HomePage} from './pages/Home'

function App() {
  return (
    <>
      <Nanvar items={MenuData}></Nanvar>
      <HomePage></HomePage>
    </>
  )
}

export default App
