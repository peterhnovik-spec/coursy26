import { readFileSync } from "node:fs";
import { calculateScores, bestProgram } from "./Matching.js";

const questions = JSON.parse(
  readFileSync(new URL("./question_bank.json", import.meta.url), "utf8")
);

// Test 1: Ja på programmeringsfrågan (Q4)
let scores = calculateScores({ Q4: "Ja" }, questions);
console.log("Test 1 (Ja på Q4):", bestProgram(scores), scores);

// Test 2: Nej på samma fråga ska ge exakt motsatta poäng
scores = calculateScores({ Q4: "Nej" }, questions);
console.log("Test 2 (Nej på Q4):", bestProgram(scores), scores);

// Test 3: Vet inte ger 0 poäng, alltså ingen ledare
scores = calculateScores({ Q4: "Vet inte" }, questions);
console.log("Test 3 (Vet inte):", bestProgram(scores), scores);

// Test 4: Ja på miljöfrågan (Q1) och Ja på fysikfrågan (Q2)
scores = calculateScores({ Q1: "Ja", Q2: "Ja" }, questions);
console.log("Test 4 (Ja på Q1 och Q2):", bestProgram(scores), scores);

// Test 5: inga svar alls
console.log("Test 5 (inga svar):", bestProgram(calculateScores({}, questions)));