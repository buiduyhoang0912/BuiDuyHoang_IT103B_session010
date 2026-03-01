const player = {
    name: "De Bruyne",
    position: "Midfielder",
    goals: 8,
    assists: 25,
    matchesPlayed: 35,
};
function addPerformanceScore(){
    console.log(` name : ${player.name}`);
    console.log(` position : ${player.position}`);
    console.log(` goals : ${player.goals}`);
    console.log(` assists : ${player.assists}`);
    console.log(` matchesPlayed : ${player.matchesPlayed}`);
    let  matchesPlayed = +((player.goals + player.assists) / player.matchesPlayed).toFixed(2)
    console.log(` matchesPlayed : ${matchesPlayed}`);
    if(matchesPlayed>=1){
        console.log(" isKeyPlayer : true");
    }else{
        console.log(" isKeyPlayer : false");   
    }
}
addPerformanceScore()