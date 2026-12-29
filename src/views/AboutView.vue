<template>
  <div class="info-layout">
    <SiteHeader :ui-labels="uiLabels" collapsible />

    <main class="info-page">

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

      <h1>{{ uiLabels.about }}</h1>

      <p>{{ uiLabels.aboutIntro }}</p>

      <h2>{{ uiLabels.aboutIdeaTitle }}</h2>
      <p>{{ uiLabels.aboutIdea }}</p>

      <h2>{{ uiLabels.aboutUsageTitle }}</h2>
      <p>{{ uiLabels.aboutUsage }}</p>
    </main>
  </div>
</template>

<script>
import SiteHeader from '@/components/SiteHeader.vue';
import socket from '@/socket';

export default {
  components: {
    SiteHeader
  },
  data() {
    return {
      lang: localStorage.getItem("lang") || "en",
      uiLabels: {}
    };
  },

  created() {
    this.onUiLabels = labels => {
      this.uiLabels = labels;
    };

    socket.on("uiLabels", this.onUiLabels);
    socket.emit("getUILabels", this.lang);
  },

  beforeUnmount() {
    socket.off("uiLabels", this.onUiLabels);
  },

  methods: {
    switchLanguage(lang) {
      this.lang = lang;
      localStorage.setItem("lang", lang);
      socket.emit("getUILabels", lang);
    }
  }
};
</script>


<style scoped>
.info-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.info-page {
  box-sizing: border-box;
  flex: 1;
  width: 100%;
  max-width: 48rem;
  margin: 0 auto;
  padding: 2rem 1.5rem 3rem;
  line-height: 1.6;
}

h1 {
  margin: 1rem 0 2rem;
  font-size: 3rem;
  text-align: center;
}

h2 {
  margin-top: 2.5rem;
}

p {
  margin-top: 1rem;
}

@media (max-width: 50rem) {
  h1 {
    font-size: 2.5rem;
  }
}
</style>