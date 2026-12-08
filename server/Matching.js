// Räknar ut poängen för en person utifrån personens svar.
// answers   = { Q1: "Ja", Q2: "Nej", Q3: "Vet inte", ... }
// questions = hela frågebanken (listan från question_bank.json)

function calculateScores(answers,questions) {
  const scores = {};

  for (const q of questions) {
    const answer = answers[q.id];

    if (answer !== "Ja" && answer !== "Nej") {
        continue;
    }

    const factor = answer === "Ja" ? 1 : -1;

    for (const code in q.weights) {
        scores[code] = (scores[code] || 0) + q.weights[code] * factor;
 
    }
}
return scores;
}

// Hittar programmet med högst poäng (null om det inte finns några poäng ännu)
function bestProgram(scores) {
  let best = null;

for (const code in scores) {
  if (best === null || scores[code] > scores[best]) {
    best = code;
  }
}
return best;
}

export { calculateScores, bestProgram };