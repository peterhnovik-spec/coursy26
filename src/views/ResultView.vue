<template>
  <div class="result-page">
    <h1>{{ uiLabels.resultsTitle }}</h1>    <!-- Resultat -->

    <p>
      {{  liveBoard.activeParticipants }} deltagare • {{ liveBoard.totalSwipes }} svar totalt
    </p>

    <BarsComponent
      v-bind:labels="liveBoard.chartLabels"
      v-bind:data="liveBoard.chartData"
    />
  </div>
</template>

<script>
// @ is an alias to /src
import BarsComponent from '@/components/BarsComponent.vue';
import socket from '@/socket';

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
  created: function () {
    this.pollId = this.$route.params.id
    const participantId = sessionStorage.getItem('participantId');
    
    this._onUiLabels = labels => { this.uiLabels = labels; };
    this._onLiveStandings = board => { if (board) this.liveBoard = board; };
    this._onPersonalResult = top3 => { this.personalTop3 = top3 || []; };

    socket.on( "uiLabels", this._onUiLabels );
    socket.on("liveStandingsUpdate", this._onLiveStandings);
    socket.on("personalResult", this._onPersonalResult);

    socket.emit( "getUILabels", this.lang );
    socket.emit( "joinPoll", this.pollId );
    if (participantId) {
      socket.emit("getPersonalResult", { pollId: this.pollId, participantId });
    }
  },
  beforeUnmount: function () {
    socket.off( "uiLabels", this._onUiLabels );
    socket.off("liveStandingsUpdate", this._onLiveStandings);
    socket.off("personalResult", this._onPersonalResult);
  }
}
</script>


<style scoped>
.result-page {
  max-width: 40rem;
  margin: 0 auto;
  padding: 2rem;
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
</style>