import { useState, useEffect } from "react";
import "./App.css";
import { Routes, Route, useNavigate } from "react-router-dom";
import Winscreen from "./winscreen";
import GameOverScreen from "./gameOverScreen";

function App() {
useState(0)
const navigate = useNavigate();
const[name,setName] = useState("");
const[battleLog1,setBattleLog1] = useState("");
const[battleLog2,setBattleLog2] = useState("");
const[playerHp,setPlayerHp] = useState(40);
const playerAttack = Math.round(Math.random()*10)
const[enemyName, setEnemyName] = useState("");
const[enemyHp,setEnemyHp] = useState("");
const[potion] = useState(12);
const[potionAmount,setPotionAmount] = useState(1);
const[potionReward, setPotionReward] = useState("")
const[enemyAttack, setEnemyAttack] = useState("")
const[enemyType, setEnemyType] = useState("")


function enemy(){
const enemyType = Math.round(Math.random()*2)
setEnemyType(enemyType)
if(enemyType == 0){
setEnemyName("Goblin")
setBattleLog1(battleLog1)
setBattleLog2(`A goblin appeared.`)
setPotionReward(Math.round(Math.random()*2))
setEnemyHp(30)
}
else if(enemyType == 1){
setEnemyName("Skeleton")
setBattleLog1(battleLog1)
setBattleLog2(`A skeleton appeared.`)
setPotionReward(Math.round(Math.random(1)*2))
setEnemyHp(40)
}
else if(enemyType == 2){
setEnemyName("Orc")
setBattleLog1(battleLog1)
setBattleLog2(`An orc appeared.`)
setPotionReward(Math.round(Math.random(1)*3))
setEnemyHp(50)
}
}

function attack(){
if(enemyType == 0){
setEnemyAttack(Math.round(Math.random()*7))
}
else if(enemyType == 1){
setEnemyAttack(Math.round(Math.random(1)*8))
}
else if(enemyType == 2){
setEnemyAttack(Math.round(Math.random(2)*9))
}
const newEnemyHp =(enemyHp-playerAttack)
setEnemyHp(newEnemyHp)
setPlayerHp(playerHp-enemyAttack)
const newPlayerHp = playerHp-enemyAttack
setBattleLog1(`You dealt ${playerAttack} damage on the ${enemyName}`)
setBattleLog2(`The ${enemyName} dealt ${enemyAttack} damage on you`)
if (newPlayerHp<=0){
  gameOver()
}
else if (newEnemyHp<= 0){
  battleWin()
  }
}

function usePotion(){
  const newHp = playerHp + potion
  const newPotionAmount = potionAmount-1
  if (potionAmount>=1){
    if (playerHp == 40){
      setBattleLog1(battleLog2)
      setBattleLog2(`You didn't use a potion since you already have max hp`)
    }
    else{
      if(newHp>=40){
        setPotionAmount(potionAmount-1)
        const hpRegained = 40 - playerHp
        setPlayerHp(40)
        setBattleLog1(battleLog2)
        setBattleLog2(`You used a potion and regained ${hpRegained} hp`)
    }
    else{
      setPotionAmount(potionAmount-1)
      setPlayerHp(newHp)
      setPotionAmount(newPotionAmount)
      setBattleLog1(battleLog2)
      setBattleLog2(`You used a potion and regained ${potion} hp`)
    }
    }
  }
    else{
        setBattleLog1(battleLog2)
        setBattleLog2(`You don't have any more potions`)
      }
    }

function battleWin(){
enemy()
const newPotionAmount = potionAmount + potionReward
setPotionAmount(newPotionAmount)
navigate("/Winscreen")
}

function gameOver(){
  enemy()
  navigate("/GameOverScreen")
}

function startGame(){
  enemy()
  navigate("/game")
}

  return (
    <Routes>
    <Route
    path="/"
    element={
      <>
      <div id="writeUserName">
        <h1>Write your username here:</h1>
      </div>
      <div id="playerName">
      <
      input type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
      />
      </div>
      <div id="startButton">
      <button onClick={startGame}>Start game</button>
      </div>
      </>
    }

    />
    <Route
        path="/game"
        element={
            <>
          <div id="hp">
          <h1>{name} HP: {playerHp}</h1>
          <div id="enemyStats"><h1>{enemyName} HP: {enemyHp}</h1></div>
          </div>
          <div id="potionText">
            <h1>Potions: {potionAmount}</h1>
          </div>
          <div id="battleButtons">
          <button id="attackBtn" onClick={attack}>Attack</button>
          <button id="potionBtn" onClick={usePotion}>Use potions</button>
          </div>
          <div id="battleLog">
          <h2>{battleLog1}</h2>
          <h2>{battleLog2}</h2>
          </div>
            </>
        }
    />
<Route
  path="/Winscreen"
  element={<Winscreen potionReward={potionReward} enemyName={enemyName} />}
  
/>
<Route
  path="/GameOverScreen"
  element={<GameOverScreen potionReward={potionReward}  setPotionAmount={setPotionAmount}
    setPlayerHp={setPlayerHp} />}
/>
</Routes>
  )
}

export default App
