<template>
  <p>{{ question.q }}</p>
  <button v-for="a in question.a" v-on:click="answer(a)" v-bind:key="a">
    {{ a }}
  </button>
</template>

<script>
export default {
  name: 'QuestionComponent',
  props: {
    question: Object
  },
  emits: ["answer"],
  methods: {
    answer: function (answer) {
      this.$emit("answer", answer);
    }
  }
}
</script>

<style scoped>
p {
  margin-bottom: 2rem;
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 2rem;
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
</style>