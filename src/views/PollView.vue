<template>
  <div class="poll-layout">
    <header class="topbar">
      <div>
        <p class="brand-name">{{ uiLabels.brandName }}</p>
        <p class="brand-sub">{{ uiLabels.brandSubject }}</p>
      </div>

      <div class="header-actions">
        <router-link to="/">
          ← {{ uiLabels.backHome }}
        </router-link>

        <div class="language-switch">
          <button type="button" :aria-pressed="lang === 'sv'" @click="switchLanguage('sv')">
            SV
          </button>

          <span aria-hidden="true">|</span>

          <button type="button" :aria-pressed="lang === 'en'" @click="switchLanguage('en')">
            EN
          </button>
        </div>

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
    switchLanguage(lang) {
      this.lang = lang;
      localStorage.setItem("lang", lang);
      socket.emit("getUILabels", lang);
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
  padding: 1rem 1.5rem;
  text-align: center;
}

h1 {
  margin: 0 0 1rem;
  font-size: 2rem;
}

.question-area {
  width: 100%;
  max-width: 48rem;
  font-size: 1.5rem;
}

.header-actions .language-switch {
  color: var(--theme-fg-color);
}

.header-actions .language-switch button:hover,
.header-actions .language-switch button:focus-visible,
.header-actions .language-switch button[aria-pressed="true"] {
  color: var(--theme-bg-color);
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

@media (max-width: 30rem) {
  h1 {
    font-size: 1.5rem;
    margin-bottom: 0.75rem;
  }
}
</style>