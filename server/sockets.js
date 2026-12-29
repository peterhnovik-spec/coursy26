function sockets(io, socket, data, staticData) {

  socket.on('getUILabels', function (lang) {
    socket.emit('uiLabels', staticData.getUILabels(lang));
  });

  socket.on('createPoll', function (d) {
    data.createPoll(d.pollId, d.lang)
    socket.emit('pollData', data.getPoll(d.pollId));
  });

  socket.on('joinPoll', function (pollId) {
    socket.join(pollId);
    socket.emit('liveStandingsUpdate', data.getLiveLeaderboard(pollId));
  });

  socket.on('participateInPoll', function (d) {
    data.participateInPoll(d.pollId, d.name, d.participantId);
    io.to(d.pollId).emit('participantsUpdate', data.getParticipants(d.pollId));
  });
  socket.on('startPoll', function (pollId) {
    io.to(pollId).emit('startPoll');
  })


  socket.on('submitAnswer', function (d) {
    data.recordParticipantAnswer(d.pollId, d.participantId, d.questionId, d.answer);
    io.to(d.pollId).emit('liveStandingsUpdate', data.getLiveLeaderboard(d.pollId));
  });

  socket.on('getPersonalResult', function (d) {
    socket.emit('personalResult', data.getPersonalTop3(d.pollId, d.participantId));
  });

  socket.on('getPeerMatches', function (d) {
    socket.emit('peerMatches', data.getPeerMatches(d.pollId, d.participantId));
  });
}

export { sockets };