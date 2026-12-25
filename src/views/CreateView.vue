<template>
  <div class="create-layout">
    <SiteHeader :ui-labels="uiLabels" collapsible @change-language="switchLanguage" />

    <main>
      <div class="page-actions">
        <router-link class="back-home" to="/">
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
      <section v-if="pollCreated" class="participants-box">
        <h2>Anslutna deltagare ({{ participants.length }})</h2>
        <p v-if="participants.length == 0">Väntar på att deltagare går med...</p>
        <ul v-else class="participant-list">
          <li v-for="p in participants" :key="p.id || p.name">
            {{ p.name || 'Deltagare' }}
          </li>
        </ul>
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
import SiteHeader from '@/components/SiteHeader.vue';
import socket from '@/socket';

export default {
  name: 'CreateView',
  components: { SiteHeader },
  data: function () {
    return {
      lang: localStorage.getItem("lang") || "en",
      pollId: "",
      pollData: {},
      participants: [],
      pollCreated: false,
      uiLabels: {},
    }
  },

  created: function () {
    this._onUiLabels = labels => { this.uiLabels = labels; };
    this._onPollData = data => {
      this.pollData = data || {};
      this.participants = data?.participants || [];
    };
    this._onParticipants = p => { this.participants = p || []; };

    socket.on("uiLabels", this._onUiLabels);
    socket.on("pollData", this._onPollData);
    socket.on("participantsUpdate", this._onParticipants);
    socket.emit("getUILabels", this.lang);
  },

  beforeUnmount: function () {
    socket.off("uiLabels", this._onUiLabels);
    socket.off("pollData", this._onPollData);
    socket.off("participantsUpdate", this._onParticipants);
  },

  methods: {
    switchLanguage(lang) {
      this.lang = lang;
      localStorage.setItem("lang", lang);
      socket.emit("getUILabels", lang);
    },

    createPoll: function () {
      if (!this.pollId.trim()) return;
      socket.emit("createPoll", { pollId: this.pollId, lang: this.lang });
      socket.emit("joinPoll", this.pollId);
      this.pollCreated = true;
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

.brand-sub {
  font-size: 0.75rem;
}

.topbar-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.language-button,
.back-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0.5rem 1.25rem;
  border: 2px solid var(--theme-fg-color);
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
}

/* Tillbaka-knappen: ifylld */
.back-button {
  background-color: var(--theme-fg-color);
  color: var(--theme-bg-color);
}

.back-button:hover,
.back-button:focus-visible {
  background-color: transparent;
  color: var(--theme-fg-color);
}

/* Språkknappen: kontur */
.language-button {
  background-color: transparent;
  color: var(--theme-fg-color);
}

.language-button:hover,
.language-button:focus-visible {
  background-color: var(--theme-fg-color);
  color: var(--theme-bg-color);
}

main {
  flex: 1;
  box-sizing: border-box;
  width: 100%;
  max-width: 40rem;
  margin: 0 auto;
  padding: 2rem 1.5rem 3rem;
  text-align: center;
}

h1 {
  margin: 1rem 0 0;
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
  font-size: 1.125rem;
}

input {
  box-sizing: border-box;
  display: block;
  width: 100%;
  margin-top: 0.5rem;
  padding: 1.25rem;
  border: 1px solid #d8d8d8;
  border-radius: 0.5rem;
  background-color: white;
  color: var(--foreground-color);
  font-size: 1.25rem;
  text-align: center;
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

.participants-box {
  margin-top: 1.25rem;
  padding: 1.25rem;
  border-left: 0.25rem solid var(--theme-bg-color);
  border-radius: 0.5rem;
}

.participant-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.participant-list li {
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  background-color: var(--theme-bg-color);
  color: var(--theme-fg-color);
  font-size: 0.95rem;
}

</style>