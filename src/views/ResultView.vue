<template>
  <div class="result-page">
    <div class="language-controls">
      <router-link to="/" class="home-link">
        ← {{ uiLabels.backHome || 'Tillbaka till startsidan' }}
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

    <h1>{{ uiLabels.resultsTitle }}</h1> <!-- Resultat -->

    <section v-if="personalTop3.length > 0" class="personal-result">
      <div v-for="(program, index) in personalTop3.slice(0, 3)" :key="program.code" class="program-choice">
        <button type="button" :class="index === 0 ? 'top-card' : 'runner-card'" :aria-expanded="selectedIndex === index"
          @click="selectProgram(index)">
          <template v-if="index === 0">
            <span class="badge">{{ uiLabels.bestMatch }}</span>

            <span class="program-name">
              {{ uiLabels.programNames?.[program.name] || program.name }}
            </span>

            <span class="match-percent">
              {{ program.percent }}% {{ uiLabels.matchLabel }}
            </span>
          </template>

          <template v-else>
            <strong>
              #{{ index + 1 }}
              {{ uiLabels.programNames?.[program.name] || program.name }}
            </strong>
            <span>{{ program.percent }}%</span>
          </template>
        </button>

        <Transition name="slide">
          <div v-if="selectedIndex === index" class="info-panel">
            <div class="info-content">
              <div class="program-info">
                <p>
                  {{ uiLabels.programDescriptions?.[program.code] || programInfo[program.code]?.description }}
                </p>

                <a :href="programInfo[program.code]?.url" target="_blank" rel="noopener noreferrer">
                  {{ uiLabels.readMore }}
                </a>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </section>

    <section v-if="peerMatches.length > 0" class="peer-matches">
      <h2>
        {{ lang == 'sv' ? 'Vem i rummet matchar du bäst med? (Topp 5)' : 'Your top matches in the room (Top 5)' }}
      </h2>
      <div class="runners-up">
        <div v-for="(peer, index) in peerMatches" :key="peer.id" class="runner-card">
          <div>
            <strong>
              #{{ index + 1 }} {{ peer.name }}
            </strong>
            <span v-if="peer.topProgram" class="peer-program">
              - {{ uiLabels.programNames?.[peer.topProgram] || peer.topProgram }}
            </span>
          </div>
          <span class="peer-percent">
            {{ peer.percent }}%
          </span>
        </div>
      </div>
    </section>

    <section class="live-results">
      <h2>{{ uiLabels.roomDistribution }}</h2>

      <p>
        {{ liveBoard.activeParticipants }} {{ uiLabels.participantsLabel }}
        • {{ liveBoard.totalSwipes }} {{ uiLabels.totalAnswersLabel }}
      </p>

      <BarsComponent :ui-labels="uiLabels" :labels="liveBoard.chartLabels" :data="liveBoard.chartData" />
    </section>
  </div>
</template>

<script>
// @ is an alias to /src
import BarsComponent from '@/components/BarsComponent.vue';
import socket, { getParticipantId } from '@/socket';
import programInfo from '@/data/programInfo.js';

export default {
  name: 'ResultView',
  components: {
    BarsComponent
  },
  data: function () {
    return {
      lang: localStorage.getItem("lang") || "en",
      uiLabels: {},
      pollId: "",
      personalTop3: [],
      peerMatches: [],
      selectedIndex: 0,
      programInfo: programInfo,
      liveBoard: {
        activeParticipants: 0,
        totalSwipes: 0,
        chartLabels: [],
        chartData: {}
      }
    }
  },
  computed: {
    selectedProgram() {
      return this.personalTop3[this.selectedIndex];
    },
    topProgramInfo() {
      return programInfo[this.selectedProgram?.code] || null;
    }
  },
  methods: {
    selectProgram(index) {
      this.selectedIndex = index;
    },
    switchLanguage(lang) {
      this.lang = lang;
      localStorage.setItem("lang", lang);
      socket.emit("getUILabels", lang);
    }
  },

  created: function () {
    this.pollId = this.$route.params.id
    const participantId = getParticipantId();

    this._onUiLabels = labels => { this.uiLabels = labels; };
    this._onLiveStandings = board => {
      if (board) this.liveBoard = board;
      if (participantId) {
        socket.emit('getPeerMatches', { pollId: this.pollId, participantId });
      }
    };
    this._onPersonalResult = top3 => { this.personalTop3 = top3 || []; };
    this._onPeerMacthes = matches => { this.peerMatches = matches || []; };

    socket.on("uiLabels", this._onUiLabels);
    socket.on("liveStandingsUpdate", this._onLiveStandings);
    socket.on("personalResult", this._onPersonalResult);
    socket.on("peerMatches", this._onPeerMacthes);

    socket.emit("getUILabels", this.lang);
    socket.emit("joinPoll", this.pollId);
    if (participantId) {
      socket.emit("getPersonalResult", { pollId: this.pollId, participantId });
      socket.emit("getPeerMatches", { pollId: this.pollId, participantId });
    }
  },
  beforeUnmount: function () {
    socket.off("uiLabels", this._onUiLabels);
    socket.off("liveStandingsUpdate", this._onLiveStandings);
    socket.off("personalResult", this._onPersonalResult);
    socket.off("peerMatches", this._onPeerMacthes);
  }
}
</script>


<style scoped>
button.top-card,
button.runner-card {
  width: 100%;
  font: inherit;
  cursor: pointer;
}

button.top-card {
  display: block;
  border: none;
}

button.runner-card {
  color: var(--foreground-color);
  text-align: left;
}

.program-name {
  display: block;
  margin: 0.5rem 0;
  font-size: 1.75rem;
  font-weight: 700;
}

.program-info {
  margin-top: 1rem;
}

.program-info h3 {
  margin: 0 0 0.75rem;
}

.runner-card[aria-expanded="true"] {
  border-color: var(--theme-bg-color);
}

.language-controls {
  max-width: 36rem;
  margin: 0 auto 1rem;
}

.language-button {
  padding: 0.75rem 1rem;
  border: 1px solid var(--theme-bg-color);
  border-radius: 0.5rem;
  background-color: white;
  color: var(--theme-bg-color);
  font: inherit;
  cursor: pointer;
}

.result-page {
  width: 95%;
  margin: 0 auto;
  padding: 2rem 1rem;
}

h1 {
  margin-bottom: 1rem;
  font-size: 2.5rem;
}

p {
  margin-bottom: 4rem;
  font-size: 1.25rem;
  line-height: 1.5;
}

.personal-result {
  margin-bottom: 2.5rem;
}

.top-card {
  background-color: var(--theme-bg-color);
  color: var(--theme-fg-color);
  padding: 1.5rem;
  border-radius: 0.75rem;
  text-align: center;
  margin-bottom: 1rem;
}

.badge {
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  opacity: 0.9;
}

.top-card h2 {
  margin: 0.5rem 0;
  font-size: 1.75rem;
}

.match-percent {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
}

.runners-up {
  display: grid;
  gap: 0.75rem;
}

.runner-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.25rem;
  background: white;
  border: 1px solid #d8d8d8;
  border-radius: 0.5rem;
}

.result-page>h1,
.result-page>h2,
.result-page>p,
.personal-result {
  max-width: 36rem;
  margin-left: auto;
  margin-right: auto;
}

.program-info {
  margin-bottom: 1rem;
  padding: 1rem 1.5rem;
  border: 1px solid #ddd;
  border-radius: 0.75rem;
}

.program-info p {
  margin: 0 0 0.75rem;
  font-size: 1rem;
}

.program-info a {
  display: inline-block;
  padding: 0.75rem 1.25rem;
  border-radius: 0.5rem;
  background-color: var(--theme-bg-color);
  color: var(--theme-fg-color);
  font-weight: 600;
  text-decoration: none;
}

.program-info a:hover {
  box-shadow: 0 0.25rem 0.75rem rgba(0, 0, 0, 0.15);
}

.program-choice {
  margin-bottom: 0.75rem;
  border: 1px solid #d8d8d8;
  border-radius: 0.75rem;
  background-color: white;
}

.program-choice .top-card {
  margin-bottom: 0;
}

.info-panel {
  display: grid;
  grid-template-rows: 1fr;
}

.info-content {
  min-height: 0;
  overflow: hidden;
}

.slide-enter-active,
.slide-leave-active {
  transition: grid-template-rows 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  grid-template-rows: 0fr;
}

.program-choice>button {
  margin: 0;
  border: none;
  border-radius: 0.75rem;
}

.program-choice>button[aria-expanded="true"] {
  border-radius: 0.75rem 0.75rem 0 0;
}

.program-choice .program-info {
  margin: 0;
  border: none;
  border-radius: 0 0 0.75rem 0.75rem;
}

.language-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.home-link {
  color: var(--theme-bg-color);
  font-weight: 600;
  text-decoration: none;
}

.peer-matches {
  max-width: 36rem;
  margin: 0 auto 2.5rem;
}

.peer-program {
  color: #656565;
  font-size: 0.9rem;
}

.peer-percent {
  font-weight: 700;
  color: var(--theme-bg-color);
}

.live-results {
  width: 100%;
  max-width: 48rem;
  margin: 2rem auto 0;
}

.live-results h2 {
  margin: 0 0 0.75rem;
}

.live-results p {
  margin: 0 0 1.5rem;
}
</style>