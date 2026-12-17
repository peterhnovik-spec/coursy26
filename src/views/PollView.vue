<template>
  <div class="poll-layout">
    <header class="topbar">
      <div>
        <p class="brand-name">{{ uiLabels.brandName }}</p>
        <p class="brand-sub">{{ uiLabels.brandSubject }}</p>
      </div>

      <div class="header-actions">
        <button type="button" class="language-button" @click="switchLanguage">
          {{ uiLabels.changeLanguage }}
        </button>

        <router-link to="/">← {{ uiLabels.backHome }}</router-link>
      </div>
    </header>

    <main>
      <h1>{{ uiLabels.pollTitle }}</h1> <!-- Vilken ingengör är du? -->

      <div class="question-area">
        <QuestionComponent v-if="question" :key="question.id" :question="question" :ui-labels="uiLabels"
          :next-question="questions[currentIndex + 1]" @answer="submitAnswer" />
        <p v-else>{{ uiLabels.pollFinished }}</p> <!-- Tack, du har svarat på alla frågor! -->
      </div>
    </main>
  </div>
</template>

<script>
// @ is an alias to /src
import QuestionComponent from '@/components/QuestionComponent.vue';
import questions from '../../server/question_bank.json';
import socket, { getParticipantId } from '@/socket';

export default {
  name: 'PollView',
  components: {
    QuestionComponent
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
    socket.on("submittedAnswersUpdate", this._onSubmittedAnswers);
    socket.on("uiLabels", this._onUiLabels);
    socket.emit("getUILabels", this.lang);
    socket.emit("joinPoll", this.pollId);
  },
  beforeUnmount: function () {
    socket.off("submittedAnswersUpdate", this._onSubmittedAnswers);
    socket.off("uiLabels", this._onUiLabels);
  },
  methods: {
    switchLanguage: function () {
      if (this.lang === "en") {
        this.lang = "sv";
      } else {
        this.lang = "en";
      }

      localStorage.setItem("lang", this.lang);
      socket.emit("getUILabels", this.lang);
    },

    submitAnswer: function (answer) {
      if (!this.question) {
        return;
      }

      socket.emit("submitAnswer", {
        pollId: this.pollId,
        answer: answer,
        participantId: getParticipantId(),
        questionId: this.question.id,
      });
      this.currentIndex = this.currentIndex + 1;
      if (this.currentIndex >= this.questions.length) {
        this.$router.push("/result/" + this.pollId);
      }
    }
  }
}
</script>

<style scoped>
.header-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem;
}

.language-button {
  padding: 0.75rem 1rem;
  border: 1px solid white;
  border-radius: 0.5rem;
  background-color: transparent;
  color: white;
  font: inherit;
  cursor: pointer;
}

.poll-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.topbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1rem 2rem;
  background-color: var(--theme-bg-color);
  color: var(--theme-fg-color);
}

.topbar p {
  margin: 0;
}

.brand-name {
  font-family: 'Source Serif 4', Georgia, serif;
  font-size: 1.5rem;
}

.topbar a {
  color: inherit;
}

main {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.5rem;
  text-align: center;
}

h1 {
  margin: 0 0 2rem;
  font-size: 3rem;
}

.question-area {
  width: 100%;
  max-width: 48rem;
  font-size: 1.5rem;
}

/* :deep() når in i QuestionComponent trots scoped */
.question-area :deep(button) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-width: 9rem;
  min-height: 6rem;
  margin: 0.5rem;
  padding: 1rem 2rem;
  font-size: 1.5rem;
  cursor: pointer;
}

.question-area :deep(button svg),
.question-area :deep(button img) {
  width: 3rem;
  height: 3rem;
}

@media (max-width: 50rem) {
  .topbar {
    padding: 1rem 1.5rem;
  }

  h1 {
    font-size: 2.5rem;
  }

  .question-area :deep(button) {
    min-width: 6rem;
    min-height: 5rem;
    margin: 0.25rem;
    padding: 0.75rem 1rem;
  }
}
</style>