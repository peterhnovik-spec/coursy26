<template>
  <div class="create-layout">
    <aside>
      <p class="brand-name"> {{ uiLabels.brandName }}</p> <!-- UPPSALA UNIVERSITET -->
      <p> {{ uiLabels.brandSubject }}</p> <!-- INGENJÖRSVETENSKAP -->

      <router-link to="/">
        ← {{ uiLabels.backHome }} <!-- Till startsidan -->
      </router-link>

      <button type="button" class="language-button" @click="switchLanguage">
        {{ uiLabels.changeLanguage }} <!-- byt språk -->
      </button>
    </aside>

    <main>
      <h1>{{ uiLabels.createTitle }}</h1> <!-- Skapa omröstning -->

      <section>
        <h2> {{ uiLabels.createStep }}</h2> <!-- 1. Skapa omröstningen -->

        <label>
          {{ uiLabels.pollIdLabel }} <!-- Omröstningens ID -->
          <input type="text" v-model="pollId">
        </label>

        <button class="button" @click="createPoll">
          {{ uiLabels.createTitle }} <!-- Skapa omröstning -->
        </button>
      </section>

      <section>
        <h2> {{ uiLabels.startStep }}</h2> <!-- 2. Starta omröstningen -->

        <button class="button" @click="startPoll">
          {{ uiLabels.startPoll }} <!-- Starta omröstningen -->
        </button>

        <router-link :to="'/result/' + pollId">
          {{ uiLabels.viewResults }} → <!-- Se resultat -->
        </router-link>
      </section>
    </main>
  </div>
</template>

<script>
import socket from '@/socket';

export default {
  name: 'CreateView',
  data: function () {
    return {
      lang: localStorage.getItem("lang") || "en",
      pollId: "",
      pollData: {},
      uiLabels: {},
    }
  },
  created: function () {
    socket.on("uiLabels", labels => this.uiLabels = labels);
    socket.on("pollData", data => this.pollData = data);
    socket.on("participantsUpdate", p => this.pollData.participants = p);
    socket.emit("getUILabels", this.lang);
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

    createPoll: function () {
      socket.emit("createPoll", { pollId: this.pollId, lang: this.lang });
      socket.emit("joinPoll", this.pollId);
    },

    startPoll: function () {
      socket.emit("startPoll", this.pollId);
    }
  }
}
</script>

<style scoped>
.language-button {
  margin-top: 1.5rem;
  padding: 0.75rem 1rem;
  border: 1px solid white;
  border-radius: 0.5rem;
  background-color: transparent;
  color: white;
}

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