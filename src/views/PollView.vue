<template>
  <div class="poll-page">
    <QuestionComponent
      v-bind:question="question"
      v-on:answer="submitAnswer($event)"
    />
  </div>
</template>

<script>
// @ is an alias to /src
import QuestionComponent from '@/components/QuestionComponent.vue';
import socket from '@/socket';

export default {
  name: 'PollView',
  components: {
    QuestionComponent
  },
  data: function () {
    return {
      lang: localStorage.getItem("lang") || "sv",
      uiLabels: {},
      question: {
        q: "",
        a: []
      },
      pollId: "inactive poll",
      submittedAnswers: {}
    }
  },
  created: function () {
    this.pollId = this.$route.params.id;
    this._onQuestionUpdate = q => { this.question = q || {q: "", a: []}; };
    this._onSubmittedAnswers = answers => { this.submittedAnswers = answers || {}; };
    this._onUiLabels = labels => { this.uiLabels = labels; };
    socket.on( "questionUpdate", this._onQuestionUpdate );
    socket.on( "submittedAnswersUpdate", this._onSubmittedAnswers );
    socket.on( "uiLabels", this._onUiLabels );
    socket.emit( "getUILabels", this.lang );
    socket.emit( "joinPoll", this.pollId );
  },
beforeUnmount: function () {
  socket.off( "questionUpdate", this._onQuestionUpdate );
  socket.off( "submittedAnswersUpdate", this._onSubmittedAnswers );
  socket.off( "uiLabels", this._onUiLabels );
},
  methods: {
    submitAnswer: function (answer) {
      socket.emit("submitAnswer", {
        pollId: this.pollId, 
        answer: answer,
        participantId: sessionStorage.getItem('participantId'),
      questionID: this.question.id,
  });
    }
  }
}
</script>


<style scoped>
.poll-page {
  max-width: 40rem;
  margin: 0 auto;
  padding: 2rem;
  line-height: 1.5;
}
</style>