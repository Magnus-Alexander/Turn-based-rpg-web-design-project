import { useState, useEffect} from "react";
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
const[userNameNotFound,setUserNameNotFound] = useState("");
const[playerHp,setPlayerHp] = useState(40);
const[playerMana,setPlayerMana] = useState(20);
const playerAttack = Math.round(Math.random(0)*10)
const specialPlayerAttack = Math.round(Math.random(5)*25)
const[enemyName, setEnemyName] = useState("");
const[enemyHp,setEnemyHp] = useState("");
const[potion] = useState(12);
const[manaPotion] = useState(12);
const[potionAmount,setPotionAmount] = useState(2);
const[manaPotionAmount,setManaPotionAmount] = useState(2);
const[potionReward, setPotionReward] = useState("")
const[manaPotionReward, setManaPotionReward] = useState("")
const[enemyAttack, setEnemyAttack] = useState("")
const[enemyType, setEnemyType] = useState("")

function enemy(){
const enemyType = Math.round(Math.random()*2)
setEnemyType(enemyType)
if(enemyType == 0){
setEnemyName("Goblin")
setBattleLog1(battleLog1)
setBattleLog2(`A goblin appeared.`)
setPotionReward(Math.round(Math.random(0)*2))
setManaPotionReward(Math.round(Math.random(0)*2))
setEnemyHp(30)
}
else if(enemyType == 1){
setEnemyName("Skeleton")
setBattleLog1(battleLog1)
setBattleLog2(`A skeleton appeared.`)
setPotionReward(Math.round(Math.random(1)*2))
setManaPotionReward(Math.round(Math.random(1)*2))
setEnemyHp(40)
}
else if(enemyType == 2){
setEnemyName("Orc")
setBattleLog1(battleLog1)
setBattleLog2(`An orc appeared.`)
setPotionReward(Math.round(Math.random(1)*3))
setManaPotionReward(Math.round(Math.random(1)*3))
setEnemyHp(50)
}
}

function attack(){
  let damage = 0
if(enemyType == 0){
 damage = Math.round(Math.random(0)*7)
setEnemyAttack(damage)
}
else if(enemyType == 1){
damage = Math.round(Math.random(1)*8)
setEnemyAttack(damage)
}
else if(enemyType == 2){
damage = Math.round(Math.random(2)*9)
setEnemyAttack(damage)
}
const newEnemyHp =(enemyHp-playerAttack)
setEnemyHp(newEnemyHp)
setPlayerHp(playerHp-damage)
const newPlayerHp = playerHp-damage
setBattleLog1(`You dealt ${playerAttack} damage on the ${enemyName}`)
setBattleLog2(`The ${enemyName} dealt ${damage} damage on you`)
if (newPlayerHp<=0){
  gameOver()
}
else if (newEnemyHp<= 0){
  battleWin()
  }
}

function specialAttack(){
let damage = 0
const newMana = playerMana - 7
if(newMana >= 0){
setPlayerMana(newMana)
if(enemyType == 0){
damage = Math.round(Math.random(0)*7)
setEnemyAttack(damage)
}
else if(enemyType == 1){
damage = Math.round(Math.random(1)*8)
setEnemyAttack(damage)
}
else if(enemyType == 2){
damage = Math.round(Math.random(2)*9)
setEnemyAttack(damage);
}
const newEnemyHp =(enemyHp-specialPlayerAttack)
setEnemyHp(newEnemyHp)
setPlayerHp(playerHp-damage)
const newPlayerHp = playerHp-damage
setBattleLog1(`You dealt ${specialPlayerAttack} damage on the ${enemyName}`)
setBattleLog2(`The ${enemyName} dealt ${damage} damage on you`)
if (newPlayerHp<=0){
  gameOver()
}
else if (newEnemyHp <= 0){
  battleWin()
  }
}
else{
  setBattleLog1(battleLog2)
  setBattleLog2(`You need at least 7 mana to do that`)
}
}

function usePotion(){
  const newHp = playerHp + potion
  const newPotionAmount = potionAmount-1
  if (potionAmount >= 1){
    if (playerHp == 40){
      setBattleLog1(battleLog2)
      setBattleLog2(`You didn't use a health potion since you already have max hp`)
    }
    else{
      if(newHp >= 40){
        setPotionAmount(newPotionAmount)
        const hpRegained = 40 - playerHp
        setPlayerHp(40)
        setBattleLog1(battleLog2)
        setBattleLog2(`You used a health potion and regained ${hpRegained} hp`)
    }
    else{
      setPlayerHp(newHp)
      setPotionAmount(newPotionAmount)
      setBattleLog1(battleLog2)
      setBattleLog2(`You used a health potion and regained ${potion} hp`)
    }
    }
  }
    else{
        setBattleLog1(battleLog2)
        setBattleLog2(`You don't have any more health potions`)
      }
    }

function useManaPotion(){
const newMana = playerMana + manaPotion
const newManaPotionAmount = manaPotionAmount-1
if (manaPotionAmount >=1 ){
  if (playerMana == 20){
    setBattleLog1(battleLog2)
    setBattleLog2(`You didn't use a potion since you already have max mana`)
    }
  else{
      if(newMana >= 20){
        setManaPotionAmount(manaPotionAmount-1)
        const manaRegained = 20 - playerMana
        setPlayerMana(20)
        setBattleLog1(battleLog2)
        setBattleLog2(`You used a mana potion and regained ${manaRegained} hp`)
      }
      else{
      setPlayerMana(newMana)
      setManaPotionAmount(newManaPotionAmount)
      setBattleLog1(battleLog2)
      setBattleLog2(`You used a mana potion and regained ${manaPotion} mana`)
    }
  }
}
else{
    setBattleLog1(battleLog2)
    setBattleLog2(`You don't have any more mana potions`)
}
}

function battleWin(){
const newPotionAmount = potionAmount + potionReward
const newManaPotionAmount = manaPotionAmount + manaPotionReward
setPotionAmount(newPotionAmount)
setManaPotionAmount(newManaPotionAmount)
navigate("/Winscreen")
}

function gameOver(){
  enemy()
  navigate("/GameOverScreen")
}

function startGame(){
  if (name == ""){
  setUserNameNotFound("You need to choose a username")
  return;
  }

  fetch("/api/players", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      hp: playerHp,
      mana: playerMana,
      potions: potionAmount,
      manaPotions: manaPotionAmount,
    }),
  })
    .then(async response => {
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Could not save player");
      }
      setUserNameNotFound("");
      enemy();
      navigate("/game");
    })
    .catch(error => {
      setUserNameNotFound(
        error instanceof Error ? `Could not save player: ${error.message}` : "Could not save player"
      );
    });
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
      <div id="usernameNotFound">
        <h1>{userNameNotFound}</h1>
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
      <div id="gameExplanation">
        <h2>This i a turn-based rpg game where you fight goblins, skeleton or orcs</h2>
        <h2>Whenever you use a turn the enemy attacks you</h2>
        <h2>You can use a turn to attack, which is free</h2>
        <h2>You can use a health potion to regain health</h2>
        <h2>You can use a turn to do a special attack,</h2>
        <h2>this is an extra powerful attack but you need mana to use it</h2>
        <h2>You can use a mana potion to regain mana</h2>
        <h2>Using a mana potion does not take a turn</h2>
        <h2>The attack numbers of the player and every enemy is based on random numbers</h2>
        <h2>Those numbers are within specific ranges</h2>
      </div>h2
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
          <div id="mana">
          <h1>{name} mana: {playerMana}</h1>
          </div>
          <div id="potionText">
          <h1>Health potions: {potionAmount}</h1>
          <h1>Mana potions: {manaPotionAmount}</h1>
          </div>
          <div id="battleButtons">
          <button id="specialAttackBtn" onClick={specialAttack}> Special attack</button>
          <button id="attackBtn" onClick={attack}>Attack</button>
          <button id="potionBtn" onClick={usePotion}>Use health potion</button>
          <button id="manaPotionButton" onClick={useManaPotion}>Use mana potion</button>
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
  element={<Winscreen potionReward={potionReward} manaPotionReward={manaPotionReward} enemyName={enemyName} enemy={enemy}/>}
  
/>
<Route
  path="/GameOverScreen"
  element={<GameOverScreen potionReward={potionReward}  setPotionAmount={setPotionAmount} setManaPotionAmount={setManaPotionAmount}
    setPlayerHp={setPlayerHp} setPlayerMana={setPlayerMana} />}
/>
</Routes>
  )
}

export default App
