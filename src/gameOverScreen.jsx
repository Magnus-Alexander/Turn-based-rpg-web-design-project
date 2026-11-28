import { useNavigate } from "react-router-dom";
function gameOver({setPotionAmount, setPlayerHp, setManaPotionAmount, setPlayerMana}) {
    function restartGame() {
    setPotionAmount(1)
    setManaPotionAmount(1)
    setPlayerHp(40)
    setPlayerMana(20)

    }
    const navigate = useNavigate();
    function restart(){
    restartGame()
    navigate("/game")
    }
    return(
        <div id="gameOverContent">
        <div id="gameOverText">
        <div id="gameOver"> 
        <h1>Game Over</h1>
        </div>
        <div>
        <h1>You Lost</h1>
        </div>
        </div>
        <button id="restartButton" onClick={restart}>Restart</button>
        </div>
    )
}
export default gameOver