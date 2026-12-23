<template>
  <div class="deck">
    <!-- Nästa kort, synligt bakom det främre -->
    <section v-if="nextQuestion" class="question-card behind" aria-hidden="true">
      <p>{{ uiLabels[nextQuestion.id] || nextQuestion.q }}</p>
    </section>

    <!-- Nuvarande kort, det enda som rör sig -->
    <SwipeCard ref="card" class="front" @swiped="onSwiped">
      <section class="question-card">
        <p>{{ uiLabels[question.id] || question.q }}</p>
      </section>
    </SwipeCard>
  </div>

  <section class="options">
    <button type="button" @click="$refs.card.fly('nej')">
      <span class="symbol">×</span>
      {{ uiLabels.answerNo }} <!-- Nej -->
    </button>

    <button type="button" @click="$refs.card.fly('vet_ej')">
      <span class="symbol">
        <span class="icon">?</span>
      </span>
      {{ uiLabels.answerUnsure }} <!-- vet ej -->
    </button>

    <button type="button" @click="$refs.card.fly('ja')">
      <span class="symbol yes">
        <span class="icon">♥</span>
      </span>
      {{ uiLabels.answerYes }} <!-- ja -->
    </button>
  </section>
</template>

<script>
import SwipeCard from './SwipeCard.vue'; // justera sökvägen vid behov

// Översätter riktning till svar
const SWIPE_ANSWERS = {
  right: 'Ja',
  ja: 'Ja',
  left: 'Nej',
  nej: 'Nej',
  down: 'Vet inte',
  vet_ej: 'Vet inte'
};

export default {
  name: 'QuestionComponent',
  components: {
    SwipeCard
  },
  props: {
    uiLabels: {
      type: Object,
      required: true
    },
    question: {
      type: Object,
      required: true
    },
    nextQuestion: {
      type: Object,
      default: null
    }
  },
  emits: ['answer'],
  methods: {
    onSwiped(value) {
      // Fungerar både om SwipeCard skickar en riktning och ett färdigt svar
      this.$emit('answer', SWIPE_ANSWERS[value] ?? value);
    }
  }
};
</script>


<style scoped>
.deck {
  display: grid;
  grid-template-rows: minmax(0, 1fr);
  width: min(100%, 40dvh);
  max-width: 24rem;
  aspect-ratio: 4 / 5;
  margin: 0 auto;
}

/* Båda korten hamnar i samma ruta */
.deck>* {
  grid-area: 1 / 1;
  min-width: 0;
  min-height: 0;
}

.front {
  position: relative;
  z-index: 1;
}

.question-card {
  box-sizing: border-box;
  height: 100%;
  background-color: var(--theme-card-bg, #fff);
  color: var(--theme-card-fg, #1a1a1a);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
  overflow: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  touch-action: none;
}

/* Gör att nästa kort skymtar under det främre */
.behind {
  transform: translateY(0.75rem);
}

p {
  margin: 0;
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.5rem;
  line-height: 1.25;
}

.options {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 1.5rem;
  margin-top: 1rem;
}

button {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 0;
  border: none;
  background: none;
  color: #656565;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
}

.symbol {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border: 1px solid #d8d8d8;
  border-radius: 50%;
  background-color: white;
  font-family: 'Helvetica Neue', Arial, sans-serif;
  font-size: 1.75rem;
  font-weight: 300;
  line-height: 1;
  transition: box-shadow 0.2s;
}

button:hover .symbol {
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
}

.yes {
  border-color: var(--theme-bg-color);
  background-color: var(--theme-bg-color);
  color: var(--theme-fg-color);
}

.icon {
  display: block;
  transform: translateY(-0.1rem);
}

@media (max-width: 30rem) {
  .deck {
    width: min(100%, 32dvh);
    max-width: 16rem;
  }

  .question-card {
    padding: 1rem;
  }

  p {
    font-size: 1.125rem;
  }
}
</style>