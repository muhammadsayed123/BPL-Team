import { Suspense } from 'react'
import './App.css'
import AvailablePlayer from './assets/Components/AvailablePlayer/AvailablePlayer'
import Navbar from './assets/Components/Navbar/Navbar'
import SelectedPlayer from './assets/Components/SelectedPlayer/SelectedPlayer'

const fetchPlayer=async()=>{
  const res= await fetch('/players.json')
  return res.json()
}

function App() {

  const playerPromise=fetchPlayer()

  return ( 
    <>
      <Navbar></Navbar>
      <Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
        <AvailablePlayer playerPromise={playerPromise}></AvailablePlayer>
      </Suspense>
      <SelectedPlayer></SelectedPlayer>
    </>
  )
}

export default App
