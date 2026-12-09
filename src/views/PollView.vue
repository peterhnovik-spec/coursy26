<template>
  <div class="poll-layout">
    <aside>
      <p class="brand-name">UPPSALA UNIVERSITET</p>
      <p>INGENJÖRSVETENSKAP</p>

      <router-link to="/">← Till startsidan</router-link>
    </aside>

    <main>
      <h1>Omröstning</h1>

      <SwipeCard v-if="question" :key="question.id" @swiped="onSwiped">
        <QuestionComponent :question="question" @answer="submitAnswer" />
      </SwipeCard>
      <p v-else>Tack, du har svarat på alla frågor!</p>
    </main>
  </div>
</template>

<script>
// @ is an alias to /src
import QuestionComponent from '@/components/QuestionComponent.vue';
import SwipeCard from '@/components/SwipeCard.vue';
import questions from '../../server/question_bank.json';
import socket from '@/socket';

const SWIPE_ANSWERS = { ja: "Ja", nej: "Nej", vet_ej: "Vet inte" };

export default {
  name: 'PollView',
  components: {
    QuestionComponent,
    SwipeCard
  },
  data: function () {
    return {
      lang: localStorage.getItem("lang") || "en",
      uiLabels: {},
      questions: questions,
      currentIndex: 0,
      pollId: "inactive poll",
      submittedAnswers: {}
    }
  },
  computed: {
    question: function () {
      return this.questions[this.currentIndex];
    }
  },
  created: function () {
    this.pollId = this.$route.params.id;
    this._onSubmittedAnswers = answers => { this.submittedAnswers = answers || {}; };
    this._onUiLabels = labels => { this.uiLabels = labels; };
    socket.on( "submittedAnswersUpdate", this._onSubmittedAnswers );
    socket.on( "uiLabels", this._onUiLabels );
    socket.emit( "getUILabels", this.lang );
    socket.emit( "joinPoll", this.pollId );
  },
  beforeUnmount: function () {
    socket.off( "submittedAnswersUpdate", this._onSubmittedAnswers );
    socket.off( "uiLabels", this._onUiLabels );
  },
  methods: {
    onSwiped: function (direction) {
      this.submitAnswer(SWIPE_ANSWERS[direction]);
    },
    submitAnswer: function (answer) {
      if (!this.question) {
        return;
      }
    
      socket.emit("submitAnswer", {
        pollId: this.pollId, 
        answer: answer,
        participantId: sessionStorage.getItem('participantId'),
      questionId: this.question.id,
  });
    this.currentIndex= this.currentIndex + 1;
      if (this.currentIndex >= this.questions.length) {
        this.$router.push("/result/" + this.pollId);
      }
    }
  }
}
</script>

<style scoped>
.poll-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100vh;
}

aside {
  padding: 3rem;
  background-color: var(--theme-bg-color);
  color: var(--theme-fg-color);
}

.brand-name {
  font-family: 'Source Serif 4', Georgia, serif;
  font-size: 1.5rem;
}

aside a {
  display: block;
  margin-top: 2rem;
  color: inherit;
}

main {
  width: 100%;
  max-width: 40rem;
  margin: 0 auto;
  padding: 3rem;
}

h1 {
  font-size: 3rem;
}

@media (max-width: 50rem) {
  .poll-layout {
    grid-template-columns: 1fr;
  }

  aside,
  main {
    padding: 1.5rem;
  }

  h1 {
    font-size: 2.5rem;
  }
}
</style>