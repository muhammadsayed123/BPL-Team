import { Suspense, useState } from 'react'
import './App.css'
 import { ToastContainer} from 'react-toastify';
import AvailablePlayer from './assets/Components/AvailablePlayer/AvailablePlayer'
import Navbar from './assets/Components/Navbar/Navbar'
import SelectedPlayer from './assets/Components/SelectedPlayer/SelectedPlayer'

const fetchPlayer=async()=>{
  const res= await fetch('/players.json')
  return res.json()
}

const playerPromise=fetchPlayer()

function App() {

  const [toggle,setToggle]=useState(true)
  const [availableBalance,setAvailableBalance]=useState(600000)
  const [purchasedPlayer,setPurchasedPlayer]=useState([])


  const removePlayer=(p)=>{
    const fileteredData=purchasedPlayer.filter(ply=>ply.player_name!==p.player_name)
    console.log(fileteredData)
    setPurchasedPlayer(fileteredData)
    setAvailableBalance(availableBalance+p.price)
  }

  return ( 
    <>
      <Navbar availableBalance={availableBalance}></Navbar>
        <div className='max-w-[1200px] mx-auto flex justify-between items-center mt-10 mb-7'>
          <h1 className='font-bold text-2xl'>{toggle===true?"Available Player":`Selected Player (${purchasedPlayer.length}/6)`}</h1>
          <div className=''>
            <button onClick={()=>setToggle(true)} className={`py-3 px-4 border-1 border-gray-400 rounded-l-2xl border-r-0 ${toggle===true?"bg-[#E7FE29] font-bold":""}`}>Avalible</button>
            <button onClick={()=>setToggle(false)} className={`py-3 px-4 border-1 border-gray-400 rounded-r-2xl border-l-0 ${toggle===false?"bg-[#E7FE29] font-bold":""}`}>Selected <span>({purchasedPlayer.length})</span></button>
          </div>
        </div>
      {
        toggle===true?<Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
        <AvailablePlayer setPurchasedPlayer={setPurchasedPlayer} purchasedPlayer={purchasedPlayer} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} playerPromise={playerPromise}></AvailablePlayer>
        </Suspense>:<SelectedPlayer removePlayer={removePlayer} purchasedPlayer={purchasedPlayer}></SelectedPlayer>
      }  
      
      <ToastContainer />
    </>
  )
}

export default App
