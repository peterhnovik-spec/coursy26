<template>
  <div>
    lang: {{ lang }}
    {{ question.q }}
  </div>
  <BarsComponent v-bind:labels="question.a" v-bind:data="submittedAnswers"/>

  <span>{{ submittedAnswers }}</span>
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
      lang: localStorage.getItem("lang") || "sv",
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
