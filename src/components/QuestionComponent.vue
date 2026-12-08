<template>
  <div class="question-card">
    <p>{{ question.q }}</p>
    <div class="options">
      <button
        v-for="a in question.a"
        :key="a"
        type="button"
        @click="answer(a)"
      >
        {{ a }}
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'QuestionComponent',
  props: {
    question: {
      type: Object,
      required: true
    }
  },
  emits: ["answer"],
  methods: {
    answer(answer) {
      this.$emit("answer", answer);
    }
  }
};
</script>

<style scoped>
.question-card {
  background-color: var(--theme-card-bg, #ffffff);
  color: var(--theme-card-fg, #1a1a1a);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
}

p {
  margin: 0 0 2rem;
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 2rem;
  line-height: 1.25;
}

button {
  display: block;
  width: 100%;
  margin: 0 0 1rem;
  padding: 1rem 1.5rem;
  border: none;
  border-radius: 0.5rem;
  background-color: var(--theme-bg-color);
  color: var(--theme-fg-color);
  cursor: pointer;
}

button:last-child {
  margin-bottom: 0;
}
</style>