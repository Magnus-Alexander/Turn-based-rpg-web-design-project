import { useNavigate } from "react-router-dom";
function WinScreen({ potionReward, enemyName, enemy, manaPotionReward }){
    const navigate = useNavigate();
    function walk(){
        enemy()
        navigate("/game");
    }
    return(
    <div>
        <div id="DuVant">
            <h1>You Won!</h1>
        </div>
        <div id="rewardLog"><h1>The {enemyName} dropped {potionReward} health potions</h1></div>
        <div id="manaRewardLog"><h1>The {enemyName} dropped {manaPotionReward} mana potions</h1></div>
        <button id="winscreenButton" onClick={walk}>Walk</button>
    </div>
    )
}
export default WinScreen