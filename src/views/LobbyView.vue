<template>
  <div>
    <h1>Delta i omröstningen</h1>
    <div v-if="!joined">
      <label>
        Ditt namn
        <input type="text" v-model="userName">
      </label>
      <button v-on:click="participateInPoll">
        {{ this.uiLabels.participateInPoll }}
      </button>
    </div>
    <div v-if="joined" class="waiting">
      <h2>Väntar på värden</h2>
      <p>Omröstningen startar snart. Du kommer vidare automatiskt när värden startar.</p>
    </div>
  </div>
</template>

<script>
import socket from '@/socket';

export default {
  name: 'LobbyView',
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

    let participantId = sessionStorage.getItem('participantId');

    if (participantId === null) {
      participantId = crypto.randomUUID();
      sessionStorage.setItem('participantId', participantId);
    }
    socket.on("uiLabels", labels => this.uiLabels = labels);
    socket.on("participantsUpdate", p => this.participants = p);
    socket.on("startPoll", () => this.$router.push("/poll/" + this.pollId));
    socket.emit("joinPoll", this.pollId);
    socket.emit("getUILabels", this.lang);
  },
  methods: {
    participateInPoll: function () {
      socket.emit("participateInPoll", {
        pollId: this.pollId,
        name: this.userName,
        participantId: sessionStorage.getItem('participantId')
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

div {
  max-width: 40rem;
  margin: 0 auto;
  padding: 2rem;
  font-size: 1.25rem;
  line-height: 1.5;
}

div>div {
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
</style>