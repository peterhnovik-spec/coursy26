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

      <h1>{{ uiLabels.faqTitle }}</h1>

      <details>
        <summary>{{ uiLabels.faqQ1 }}</summary>
        <p>{{ uiLabels.faqA1 }}</p>
      </details>

      <details>
        <summary>{{ uiLabels.faqQ2 }}</summary>
        <p>{{ uiLabels.faqA2 }}</p>
      </details>

      <details>
        <summary>{{ uiLabels.faqQ3 }}</summary>
        <p>{{ uiLabels.faqA3 }}</p>
      </details>

      <details>
        <summary>{{ uiLabels.faqQ4 }}</summary>
        <p>{{ uiLabels.faqA4 }}</p>
      </details>

      <details>
        <summary>{{ uiLabels.faqQ5 }}</summary>
        <p>{{ uiLabels.faqA5 }}</p>
      </details>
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

details {
  padding: 1.25rem 0;
  border-bottom: 1px solid #d8d8d8;
  font-size: 1.125rem;
}

summary {
  font-weight: 600;
  cursor: pointer;
}

details p {
  margin-top: 1rem;
}

@media (max-width: 50rem) {
  h1 {
    font-size: 2.5rem;
  }
}
</style>