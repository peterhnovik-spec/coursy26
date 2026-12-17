function sockets(io, socket, data, staticData) {
  
  socket.on('getUILabels', function(lang) {
    socket.emit('uiLabels', staticData.getUILabels(lang));
  });

  socket.on('getRandomCourseQuestion', function(lang) {
    socket.emit('randomCourseQuestion', staticData.getRandomCourseQuestion(lang));
  });

  socket.on('createPoll', function(d) {
    data.createPoll(d.pollId, d.lang)
    socket.emit('pollData', data.getPoll(d.pollId));
  });

  socket.on('addQuestion', function(d) {
    data.addQuestion(d.pollId, {q: d.q, a: d.a});
    socket.emit('questionUpdate', data.activateQuestion(d.pollId));
  });

  socket.on('joinPoll', function(pollId) {
    socket.join(pollId);
    socket.emit('questionUpdate', data.activateQuestion(pollId));
    socket.emit('submittedAnswersUpdate', data.getSubmittedAnswers(pollId));
    socket.emit('liveStandingsUpdate', data.getLiveLeaderboard(pollId));
  });

  socket.on('participateInPoll', function(d) {
    data.participateInPoll(d.pollId, d.name, d.participantId);
    io.to(d.pollId).emit('participantsUpdate', data.getParticipants(d.pollId));
  });
  socket.on('startPoll', function(pollId) {
    io.to(pollId).emit('startPoll');
  })
  socket.on('runQuestion', function(d) {
    let question = data.activateQuestion(d.pollId, d.questionNumber);
    io.to(d.pollId).emit('questionUpdate', question);
    io.to(d.pollId).emit('submittedAnswersUpdate', data.getSubmittedAnswers(d.pollId));
  });

  socket.on('submitAnswer', function(d) {
    data.submitAnswer(d.pollId, d.answer, d.participantId, d.questionId);
    if (d.participantId) {
      const activeQ = data.activateQuestion(d.pollId);
      const qId = d.questionId || activeQ.id;
      if (qId) {
        data.recordParticipantAnswer(d.pollId, d.participantId, qId, d.answer);
      }
    }
    io.to(d.pollId).emit('submittedAnswersUpdate', data.getSubmittedAnswers(d.pollId));
    io.to(d.pollId).emit('liveStandingsUpdate', data.getLiveLeaderboard(d.pollId));
  });
  socket.on('getPersonalResult', function(d) {
    socket.emit('personalResult', data.getPersonalTop3(d.pollId, d.participantId));
  });
  socket.on('getPeerMatches', function(d) {
    socket.emit('peerMatches', data.getPeerMatches(d.pollId, d.participantId));
  });
}

export { sockets };