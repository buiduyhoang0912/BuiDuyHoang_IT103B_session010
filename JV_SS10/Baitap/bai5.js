const teamHistory = [
  {
    name: "Messi",
    position: "Forward",
    nationality: "Argentina",
    seasons: {
      "2022-2023": { matches: 34, goals: 21, assists: 14, yellowCards: 3 },
      "2023-2024": { matches: 32, goals: 25, assists: 15, yellowCards: 2 },
      "2024-2025": { matches: 28, goals: 18, assists: 12, yellowCards: 1 }
    }
  },
  {
    name: "Ronaldo",
    position: "Forward",
    nationality: "Portugal",
    seasons: {
      "2022-2023": { matches: 38, goals: 28, assists: 8, yellowCards: 5 },
      "2023-2024": { matches: 35, goals: 20, assists: 10, yellowCards: 4 },
      "2024-2025": { matches: 30, goals: 22, assists: 9, yellowCards: 3 }
    }
  }
];
function generatePlayerSeasonReport(playerName, teamHistory) {

  let player = teamHistory.find(function(item) {
    return item.name === playerName;
  });

  let totalMatches = 0;
  let totalGoals = 0;
  let totalAssists = 0;
  let totalYellowCards = 0;

  let bestSeasonName = "";
  let bestGoals = 0;
  let bestAssists = 0;

  for (let season in player.seasons) {

    let seasonData = player.seasons[season];

    totalMatches += seasonData.matches;
    totalGoals += seasonData.goals;
    totalAssists += seasonData.assists;
    totalYellowCards += seasonData.yellowCards;

    if (seasonData.goals > bestGoals) {
      bestGoals = seasonData.goals;
      bestAssists = seasonData.assists;
      bestSeasonName = season;
    } else if (seasonData.goals === bestGoals) {
      if (seasonData.assists > bestAssists) {
        bestGoals = seasonData.goals;
        bestAssists = seasonData.assists;
        bestSeasonName = season;
      }
    }
  }
  let averageGoalsPerMatch = (totalGoals / totalMatches).toFixed(2);
  let averageAssistsPerMatch = (totalAssists / totalMatches).toFixed(2);
  console.log("Name:", player.name);
  console.log("Position:", player.position);
  console.log("Nationality:", player.nationality);
  console.log("Total Matches:", totalMatches);
  console.log("Total Goals:", totalGoals);
  console.log("Total Assists:", totalAssists);
  console.log("Total Yellow Cards:", totalYellowCards);
  console.log("Average Goals Per Match:", averageGoalsPerMatch);
  console.log("Average Assists Per Match:", averageAssistsPerMatch);
  console.log("Best Season:", bestSeasonName);
  console.log("Goals In Best Season:", bestGoals);
  console.log("Assists In Best Season:", bestAssists);
}
generatePlayerSeasonReport("Messi", teamHistory);