<template>
  <div class="result-page">
    <h1>{{ uiLabels.resultsTitle }}</h1> <!-- Resultat -->

    <section v-if="personalTop3.length > 0" class="personal-result">
      <div class="top-card">
        <span class="badge">Din #1 Matchning:</span>
        <h2>{{ personalTop3[0].name }}</h2>
        <p class="match-percent">{{ personalTop3[0].percent }}% match</p>
      </div>

       <div v-if="topProgramInfo" class="program-info">
        <p>{{ topProgramInfo.description }}</p>
        <a :href="topProgramInfo.url" target="_blank" rel="noopener noreferrer">Läs mer här</a>
      </div>

      <div class="runners-up">
        <div v-if="personalTop3[1]" class="runner-card">
          <strong>#2 {{ personalTop3[1].name }}</strong>
          <span>{{ personalTop3[1].percent }}%</span>
        </div>
        <div v-if="personalTop3[2]" class="runner-card">
          <strong>#3 {{ personalTop3[2].name }}</strong>
          <span>{{ personalTop3[2].percent }}%</span>
        </div>
      </div>
    </section>

    <h2>Live-fördelning i rummet</h2>

    <p>
      {{ liveBoard.activeParticipants }} deltagare • {{ liveBoard.totalSwipes }} svar totalt
    </p>

    <BarsComponent v-bind:labels="liveBoard.chartLabels" v-bind:data="liveBoard.chartData" />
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
      liveBoard: {
        activeParticipants: 0,
        totalSwipes: 0,
        chartLabels: [],
        chartData: {}
      }
    }
  },
  computed: {
    topProgramInfo() {
      return programInfo[this.personalTop3[0]?.code] || null;
    }
  },

  created: function () {
    this.pollId = this.$route.params.id
    const participantId =  getParticipantId();

    this._onUiLabels = labels => { this.uiLabels = labels; };
    this._onLiveStandings = board => { if (board) this.liveBoard = board; };
    this._onPersonalResult = top3 => { this.personalTop3 = top3 || []; };

    socket.on("uiLabels", this._onUiLabels);
    socket.on("liveStandingsUpdate", this._onLiveStandings);
    socket.on("personalResult", this._onPersonalResult);

    socket.emit("getUILabels", this.lang);
    socket.emit("joinPoll", this.pollId);
    if (participantId) {
      socket.emit("getPersonalResult", { pollId: this.pollId, participantId });
    }
  },
  beforeUnmount: function () {
    socket.off("uiLabels", this._onUiLabels);
    socket.off("liveStandingsUpdate", this._onLiveStandings);
    socket.off("personalResult", this._onPersonalResult);
  }
}
</script>


<style scoped>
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
  margin-bottom: 2rem;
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
  font-weight: 700;
}


</style>