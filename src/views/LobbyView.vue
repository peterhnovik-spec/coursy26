<template>
  <SiteHeader :ui-labels="uiLabels" @change-language="switchLanguage" />
  <div class="lobby-page">
    <h1>{{ uiLabels.lobbyTitle }}</h1>

    <div v-if="!joined">
      <label>
        {{ uiLabels.yourName }}
        <input type="text" v-model="userName">
      </label>

      <button v-on:click="participateInPoll">
        {{ uiLabels.participateInPoll }}
      </button>
    </div>

    <div v-if="joined" class="waiting">
      <h2>{{ uiLabels.waitingTitle }}</h2>
      <p>{{ uiLabels.waitingMessage }}</p>
      <p class="count"> {{ participants.length }} i lobbyn:</p>
      <ul class="participant-list">
        <li v-for="p in participants" :key="p.id || p.name">
          {{ p.name }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import SiteHeader from '@/components/SiteHeader.vue';
import socket, { getParticipantId } from '@/socket';

export default {
  name: 'LobbyView',
  components: {
    SiteHeader
  },
  data: function () {
    return {
      userName: "",
      pollId: "inactive poll",
      uiLabels: {},
      joined: false,
      lang: localStorage.getItem("lang") || "en",
      participants: []
    }
  },
  created: function () {
    this.pollId = this.$route.params.id;
    getParticipantId();

    this._onUiLabels = labels => { this.uiLabels = labels; };
    this._onParticipants = p => { this.participants = p || []; };
    this.onStartPoll = () => { this.$router.push("/poll/" + this.pollId); };

    socket.on("uiLabels", this._onUiLabels);
    socket.on("participantsUpdate", this._onParticipants);
    socket.on("startPoll", this.onStartPoll);
    socket.emit("joinPoll", this.pollId);
    socket.emit("getUILabels", this.lang);
  },
  beforeUnmount: function () {
    socket.off("uiLabels", this._onUiLabels);
    socket.off("participantsUpdate", this._onParticipants);
    socket.off("startPoll", this.onStartPoll);
  },
  methods: {
    switchLanguage() {
      if (this.lang === "en") {
        this.lang = "sv";
      } else {
        this.lang = "en";
      }

      localStorage.setItem("lang", this.lang);
      socket.emit("getUILabels", this.lang);
    },
    
    participateInPoll: function () {
      if (!this.userName.trim()) return;
      socket.emit("participateInPoll", {
        pollId: this.pollId,
        name: this.userName.trim(),
        participantId: getParticipantId()
      });

      this.joined = true;
    }
  }
}
</script>

<style scoped>
h1 {
  margin-bottom: 1.5rem;
  font-size: 2.5rem;
}

input {
  display: block;
  margin-top: 0.5rem;
}

button {
  width: 100%;
}

.lobby-page {
  width: 100%;
  max-width: 40rem;
  margin: 0 auto;
  padding: 2rem;
  font-size: 1.25rem;
  line-height: 1.5;
}

.lobby-page>div {
  padding: 1rem 0;
}

input {
  width: 100%;
  margin-bottom: 1rem;
  padding: 1rem;
  border: 1px solid #d8d8d8;
  border-radius: 0.5rem;
  background-color: white;
  color: var(--foreground-color);
}

button {
  padding: 1rem 1.5rem;
  border: none;
  border-radius: 0.5rem;
  background-color: var(--theme-bg-color);
  color: var(--theme-fg-color);
  font-weight: 600;
  cursor: pointer;
}

p {
  margin-bottom: 1rem;
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 2rem;
}

div.waiting {
  margin-top: 2rem;
  padding: 1.5rem;
  border-left: 0.25rem solid var(--theme-bg-color);
  border-radius: 0.5rem;
  background-color: white;
}

.waiting h2 {
  margin: 0 0 0.75rem;
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.75rem;
}

.waiting p {
  margin: 0;
  color: #656565;
  font-family: 'Inter', Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.5;
}

.count {
  margin-top: 1rem;
  font-weight: 600;
}

.participant-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
  margin: 0.5rem 0 0;
}

.participant-list li {
  padding: 0.35rem 0.8rem;
  border-radius: 999px;
  background-color: var(--theme-bg-color);
  color: var(--theme-fg-color);
  font-size: 0.85rem;
}

@media (max-width: 30rem) {
  .lobby-page {
    padding: 1.5rem;
  }

  h1 {
    font-size: 1.75rem;
  }

  div.waiting {
    padding: 1rem;
  }
}
</style>