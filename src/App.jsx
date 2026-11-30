import { useState, useEffect} from "react";
import "./App.css";
import { Routes, Route, useNavigate } from "react-router-dom";
import Winscreen from "./winscreen";
import GameOverScreen from "./gameOverScreen";

async function apiRequest(path, options) {
  const response = await fetch(path, options);
  const result = response.status === 204 ? null : await response.json();
  if (!response.ok) {
    throw new Error((result && result.error) || "API request failed");
  }
  return result;
}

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
const[savedGame,setSavedGame] = useState(null);
const[savesLoading,setSavesLoading] = useState(true);
const[saveError,setSaveError] = useState("");
const[saveMessage,setSaveMessage] = useState("");

useEffect(() => {
  apiRequest("/api/save")
    .then(setSavedGame)
    .catch(error => {
      setSaveError(`Could not load saves: ${error.message}`);
    })
    .finally(() => setSavesLoading(false));
}, []);

function enemy(){
const enemyType = Math.floor(Math.random()*3)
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
  if (name.trim() === ""){
    setUserNameNotFound("You need to choose a username");
    return;
  }

  setName(name.trim());
  setSaveError("");
  setSaveMessage("");
  setUserNameNotFound("");
  enemy();
  navigate("/game");
}

function getCurrentGameState(){
  return {
    name,
    playerHp,
    playerMana,
    potionAmount,
    manaPotionAmount,
    enemyName,
    enemyHp,
    enemyType,
    battleLog1,
    battleLog2,
    potionReward,
    manaPotionReward,
  };
}

async function saveGame(){
  if (name.trim() === ""){
    setSaveError("Choose a username before saving the game.");
    return;
  }

  const isUpdating = savedGame !== null;

  try {
    const save = await apiRequest("/api/save", {
      method: isUpdating ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ state: getCurrentGameState() }),
    });
    setSavedGame(save);
    setSaveError("");
    setSaveMessage("Game saved.");
  } catch (error) {
    setSaveError(`Could not save game: ${error.message}`);
    setSaveMessage("");
  }
}

async function loadGame(){
  try {
    const save = await apiRequest("/api/save");
    if (!save) {
      setSaveError("There is no saved game to load.");
      return;
    }

    const state = save.state;
    setName(state.name);
    setPlayerHp(state.playerHp);
    setPlayerMana(state.playerMana);
    setPotionAmount(state.potionAmount);
    setManaPotionAmount(state.manaPotionAmount);
    setEnemyName(state.enemyName);
    setEnemyHp(state.enemyHp);
    setEnemyType(state.enemyType);
    setBattleLog1(state.battleLog1);
    setBattleLog2(state.battleLog2);
    setPotionReward(state.potionReward);
    setManaPotionReward(state.manaPotionReward);
    setSavedGame(save);
    setSaveError("");
    setSaveMessage("");
    navigate("/game");
  } catch (error) {
    setSaveError(`Could not load game: ${error.message}`);
  }
}

async function deleteSave(){
  if (!window.confirm("Delete this saved game?")) {
    return;
  }

  try {
    await apiRequest("/api/save", { method: "DELETE" });
    setSavedGame(null);
    setSaveError("");
  } catch (error) {
    setSaveError(`Could not delete save: ${error.message}`);
  }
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
      <input
        type="text"
        value={name}
        onChange={event => setName(event.target.value)}
      />
      </div>
      <div id="startButton">
        <button onClick={startGame}>Start game</button>
      </div>
      <section id="savedGames">
        <h2>Saved game</h2>
        {savesLoading && <p>Loading save...</p>}
        {saveError && <p role="alert">{saveError}</p>}
        {!savesLoading && savedGame && (
          <>
            <p>{savedGame.state.name} — saved {new Date(savedGame.updatedAt).toLocaleString()}</p>
            <div className="saveActions">
              <button className="saveButton" onClick={loadGame}>Load Game</button>
              <button className="saveButton" onClick={deleteSave}>Delete Save</button>
            </div>
          </>
        )}
        {!savesLoading && !savedGame && <p>No saved game yet.</p>}
      </section>
      <div id="gameExplanation">
        <h2>This i a turn-based rpg game where you fight goblins, skeleton or orcs</h2>
        <h2>Whenever you use a turn the enemy attacks you</h2>
        <h2>You can use a turn to attack, which is free</h2>
        <h2>You can use a health potion to regain health</h2>
        <h2>You can use a turn to do a special attack,</h2>
        <h2>this is an extra powerful attack but you need mana to use it</h2>
        <h2>You can use a mana potion to regain mana</h2>
        <h2>Using potions does not take a turn</h2>
        <h2>The attack numbers of the player and every enemy is based on random numbers</h2>
        <h2>Those numbers are within specific ranges</h2>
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
          <div id="saveGameControls">
          <button className="saveButton" onClick={saveGame}>
            {savedGame === null ? "Save Game" : "Update Save"}
          </button>
          <div id="saveMessage">
          {saveMessage && <p role="status">{saveMessage}</p>}
          {saveError && <p role="alert">{saveError}</p>}
          </div>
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
