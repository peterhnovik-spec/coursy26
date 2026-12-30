'use strict';

import { readFileSync } from 'node:fs';
import { PROGRAM_NAMES, calculateRoomDistribution } from './liveLeaderboard.js';
import { calculateScores } from './Matching.js';

const questions = JSON.parse(
  readFileSync(new URL('./question_bank.json', import.meta.url), 'utf8')
);
console.log('Antal inlästa frågor:', questions.length);

// Store data in an object to keep the global namespace clean. In an actual implementation this would be interfacing a database...
function Data() {
  this.polls = {};
}

/***********************************************
For performance reasons, methods are added to the
prototype of the Data object/class
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures
***********************************************/

Data.prototype.pollExists = function (pollId) {
  return typeof this.polls[pollId] !== "undefined"
}

Data.prototype.createPoll = function(pollId, lang="en") {
  if (!this.pollExists(pollId)) {
    let poll = {};
    poll.lang = lang;  
    poll.questions = questions;
    poll.participants = [];
    this.polls[pollId] = poll;
    console.log("poll created", pollId, poll);
  }
  return this.polls[pollId];
}

Data.prototype.getPoll = function(pollId) {
  if (this.pollExists(pollId)) {
    return this.polls[pollId];
  }
  return {};
}
Data.prototype.participateInPoll = function(pollId, name, participantId) {

  if (this.pollExists(pollId)) {
    const participants = this.polls[pollId].participants;

    for (const participant of participants) {
      if (participant.id === participantId) {
        return;
      }
    }

    participants.push({
      id: participantId,
      name: name,
      answers: {}
    });
  }
};

Data.prototype.getParticipants = function(pollId) {
  console.log("participants requested for", pollId);
  if (this.pollExists(pollId)) { 
    return this.polls[pollId].participants
  }
  return [];
}

Data.prototype.recordParticipantAnswer = function(pollId, participantId, questionId, answer) {
  if (!this.pollExists(pollId) || !participantId || !questionId) return;

  const poll = this.polls[pollId];
  let participant = poll.participants.find(p => p.id === participantId);
  
  if (!participant) {
    participant = { id: participantId, name: 'Deltagare', answers: {} };
    poll.participants.push(participant);
  }

  participant.answers[questionId] = answer;
};

Data.prototype.getLiveLeaderboard = function(pollId) {
  if (!this.pollExists(pollId)) {
    return calculateRoomDistribution([], 0);
  }

  const poll = this.polls[pollId];
  let totalSwipes = 0;

  const scoresList = poll.participants.map(participant => {
    const answers = participant.answers || {};
    totalSwipes += Object.keys(answers).length;
    return calculateScores(answers, poll.questions);
  }); 

  return calculateRoomDistribution(scoresList, totalSwipes);
}

Data.prototype.getPersonalTop3 = function(pollId, participantId) {
  if (!this.pollExists(pollId) || !participantId) return [];

  const poll = this.polls[pollId];
  const participant = poll.participants.find(p => p.id === participantId);
  if (!participant || Object.keys(participant.answers || {}).length === 0) {
    return [];
  }

  const scores = calculateScores(participant.answers, poll.questions);
  
  const maxPossible = {};
  for (const q of poll.questions) {
    const ans = participant.answers[q.id];
    if (ans !== 'Ja' && ans !== 'Nej') continue;
    for (const [code, w] of Object.entries(q.weights || {})) {
      maxPossible[code] = (maxPossible[code] || 0) + Math.abs(w);
    }
  }

  const matches = Object.keys(scores).map(code => {
    const max = maxPossible[code] || 0;
    const rawPercent = max > 0 ? Math.round(50 + 50 * (scores[code] / max)) : 50;
    return {
      code,
      name: PROGRAM_NAMES[code] || code,
      percent: Math.max(0, Math.min(100, rawPercent))
    };
  });

  matches.sort((a, b) => b.percent - a.percent);
  return matches.slice(0, 3);
};

Data.prototype.getPeerMatches = function(pollId, participantId) {
  if (!this.pollExists(pollId) || !participantId) return [];

  const poll = this.polls[pollId];
  const me = poll.participants.find(p => p.id === participantId);
  if (!me || Object.keys(me.answers || {}).length === 0) return [];

  const matches = [];

  for (const other of poll.participants) {
    if (other.id === participantId) continue;
    const otherAnswers = other.answers || {};
    if (Object.keys(otherAnswers).length === 0) continue;

    let shared = 0;
    let similarity = 0;

    for (const [qId, myAns] of Object.entries(me.answers)) {
      const otherAns = otherAnswers[qId];
      if (!otherAns) continue;
      shared += 1;
      if (myAns === otherAns) {
        similarity += 1;
      } else if (myAns === 'Vet inte' || otherAns === 'Vet inte') {
        similarity += 0.5;
      }
    }

    if (shared === 0) continue;

    const topProgram = this.getPersonalTop3(pollId, other.id)[0]?.name || '';
    matches.push({
      id: other.id,
      name: other.name || 'Deltagare',
      percent: Math.round((similarity / shared) * 100),
      topProgram
    });
  }

  matches.sort((a, b) => b.percent - a.percent);
  return matches.slice(0, 5);
};

export { Data };



