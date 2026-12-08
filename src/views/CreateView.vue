<template>
  <div class="create-layout">
    <aside>
      <p class="brand-name">	{{ uiLabels.brandName }}</p>       <!-- UPPSALA UNIVERSITET -->
      <p>	{{ uiLabels.brandSubject }}</p>                        <!-- INGENJÖRSVETENSKAP -->

      <router-link to="/">← {{ uiLabels.backHome }}</router-link>   <!-- ← Till startsidan -->
    </aside>

    <main>
      <h1>{{ uiLabels.createTitle }}</h1>       <!-- Skapa omröstning -->

      <section>
        <h2>	{{ uiLabels.createStep }}</h2>    <!-- 1. Skapa omröstningen -->

        <label>
          	{{ uiLabels.pollIdLabel }}          <!-- Omröstningens ID -->
          <input type="text" v-model="pollId">
        </label>

        <button class="button" @click="createPoll">
          {{ uiLabels.createTitle }}            <!-- Skapa omröstning -->
        </button>
      </section>

      <section>
        <h2>{{ uiLabels.questionsStep }}</h2>    <!-- 2. Lägg till frågor -->

        <label>
          {{ uiLabels.question }}                 <!-- Fråga -->
          <input type="text" v-model="question">
        </label>

        <label v-for="(_, i) in answers" :key="i">
          {{ uiLabels.answerOption }} {{ i + 1 }}       <!-- Svarsalternativ -->
          <input type="text" v-model="answers[i]">
        </label>

        <button class="button secondary" @click="addAnswer">
          	{{ uiLabels.addAnswer }}               <!-- Lägg till svarsalternativ -->
        </button>

        <button class="button" @click="addQuestion">
          {{ uiLabels.addQuestion }}      <!-- Lägg till frågan -->
        </button>

        <button class="button secondary" @click="getRandomCourseQuestion">
          	{{ uiLabels.randomCourseQuestion }}    <!-- Hämta slumpmässig kursfråga -->
        </button>
      </section>

      <section>
        <h2>{{ uiLabels.startStep }}</h2>     <!-- 3. Starta omröstningen -->

        <button class="button" @click="startPoll">
          {{ uiLabels.startPoll }}            <!-- Starta omröstningen -->
        </button>

        <label>
          {{ uiLabels.questionNumber }}        <!-- Frågans index (första frågan är 0) -->
          <input type="number" v-model="questionNumber">
        </label>

        <button class="button secondary" @click="runQuestion">
          {{ uiLabels.runQuestion }}            <!-- Visa vald fråga -->
        </button>

        <router-link :to="'/result/' + pollId">
        	{{ uiLabels.viewResults }} →        <!--Visa resultat → -->
        </router-link>
      </section>
    </main>
  </div>
</template>

<script>
import io from 'socket.io-client';
const socket = io("localhost:3000");

export default {
  name: 'CreateView',
  data: function () {
    return {
      lang: localStorage.getItem("lang") || "en",
      pollId: "",
      question: "",
      answers: ["", ""],
      questionNumber: 0,
      pollData: {},
      uiLabels: {},
    }
  },
  created: function () {
    socket.on( "uiLabels", labels => this.uiLabels = labels );
    socket.on( "pollData", data => this.pollData = data );
    socket.on( "participantsUpdate", p => this.pollData.participants = p );
    socket.on( "randomCourseQuestion", question => {
      this.question = question.q;
      this.answers = question.a;
      this.addQuestion();
    });
    socket.emit( "getUILabels", this.lang );
  },
  methods: {
    createPoll: function () {
      socket.emit("createPoll", {pollId: this.pollId, lang: this.lang })
      socket.emit("joinPoll", this.pollId);
    },
    startPoll: function () {
      socket.emit("startPoll", this.pollId)
    },
    addQuestion: function () {
      socket.emit("addQuestion", {pollId: this.pollId, q: this.question, a: this.answers } )
    },
    getRandomCourseQuestion: function () {
      socket.emit("getRandomCourseQuestion", this.lang);
    },
    addAnswer: function () {
      this.answers.push("");
    },
    runQuestion: function () {
      socket.emit("runQuestion", {pollId: this.pollId, questionNumber: this.questionNumber})
    }
  }
}
</script>

<style scoped>
.create-layout {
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

h2 {
  margin: 0;
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.5rem;
}

section {
  display: grid;
  gap: 1rem;
  margin-top: 3rem;
}

input {
  display: block;
  width: 100%;
  margin-top: 0.5rem;
  padding: 1rem;
  border: 1px solid #d8d8d8;
  border-radius: 0.5rem;
  background-color: white;
  color: var(--foreground-color);
}

button {
  border: 1px solid var(--theme-bg-color);
  cursor: pointer;
}

.secondary {
  border-color: #d8d8d8;
  background-color: white;
  color: var(--foreground-color);
}

main a {
  color: var(--theme-bg-color);
}

@media (max-width: 50rem) {
  .create-layout {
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