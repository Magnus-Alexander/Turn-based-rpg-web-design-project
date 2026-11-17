import { useNavigate } from "react-router-dom";
function WinScreen({ potionReward, enemyName }){
    const navigate = useNavigate();
    function walk(){
        navigate("/game");
    }
    return(
    <div>
        <div id="DuVant">
            <h1>You Won!</h1>
        </div>
        <div id="rewardLog"><h1>The {enemyName} dropped {potionReward} potions</h1></div>
        <button id="winscreenButton" onClick={walk}>Walk</button>
    </div>
    )
}
export default WinScreen