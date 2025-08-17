import { useState } from 'react'
import './App.css'
import HeaderBar from './components/HeaderBar/HeaderBar'
import Footer from './components/Footer/Footer'


function App() {
  const [userBalance, setUserBalance] = useState(0)
  const [selectPlayers, setSelectPlayers] = useState([])
  const handleCredit = () => {
    setUserBalance(userBalance + 100)
  }
  const handlePlayers = (price, id) => {
    if (userBalance < price) {
      alert("Not enough money!")
      return;
    }
    if(selectPlayers.includes(id)) {
      alert("This player is already in your team.")
      return;
    }
    if (selectPlayers.length >= 4) {
      alert('You can only add 4 players.')
      return;
    }
    setUserBalance(userBalance-price)
    setSelectPlayers([...selectPlayers, id])
  }
  return (
    <>
      <HeaderBar handlePlayers = {handlePlayers} selectPlayers={selectPlayers} setSelectPlayers = {setSelectPlayers} handleCredit= {handleCredit} userBalance = {userBalance}></HeaderBar>
      <Footer></Footer>
    </>
  )
}

export default App
