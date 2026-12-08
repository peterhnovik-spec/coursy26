<template>
  <div class="result-page">
    <h1>{{ uiLabels.resultsTitle }}</h1>    <!-- Resultat -->

    <p>{{ question.q }}</p>

    <BarsComponent
      v-bind:labels="question.a"
      v-bind:data="submittedAnswers"
    />
  </div>
</template>

<script>
// @ is an alias to /src
import BarsComponent from '@/components/BarsComponent.vue';
import socket from '@/socket';

export default {
  name: 'ResultView',
  components: {
    BarsComponent
  },
  data: function () {
    return {
      lang: localStorage.getItem("lang") || "en",
      uiLabels: {},
      pollId: "",
      question: { q: "", a: [] },
      submittedAnswers: {}
    }
  },
  created: function () {
    this.pollId = this.$route.params.id
    this._onUiLabels = labels => { this.uiLabels = labels; };
    this._onSubmittedAnswers = update => { this.submittedAnswers = update || {}; };
    this._onQuestionUpdate = update => { this.question = update || {q: "", a: []}; };
    socket.on( "uiLabels", this._onUiLabels );
    socket.on("submittedAnswersUpdate", this._onSubmittedAnswers);
    socket.on("questionUpdate", this._onQuestionUpdate);
    socket.emit( "getUILabels", this.lang );
    socket.emit( "joinPoll", this.pollId );
  },
  beforeUnmount: function () {
    socket.off( "uiLabels", this._onUiLabels );
    socket.off("submittedAnswersUpdate", this._onSubmittedAnswers);
    socket.off("questionUpdate", this._onQuestionUpdate);
  }
}
</script>


<style scoped>
.result-page {
  max-width: 40rem;
  margin: 0 auto;
  padding: 2rem;
}

h1 {
  margin-bottom: 1rem;
  font-size: 2.5rem;
}

p {
  margin-bottom: 2rem;
  font-size: 1.25rem;
  line-height: 1.5;
}
</style>