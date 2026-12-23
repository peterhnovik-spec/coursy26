<template>
  <div class="start-layout">
    <header class="topbar">
      <div class="brand-header">
        <button class="menu-toggle" type="button" :aria-expanded="!hideNav" :aria-label="uiLabels.menu"
          @click="toggleNav">
          {{ hideNav ? '☰' : '✕' }}
        </button>

        <div>
          <p class="brand-name">{{ uiLabels.brandName }}</p>
          <p class="brand-subtitle">{{ uiLabels.brandSubject }}</p>
        </div>
      </div>

      <ResponsiveNav class="topbar-nav" :hideNav="hideNav">
        <button type="button" @click="switchLanguage">
          {{ uiLabels.changeLanguage }}
        </button>

        <router-link to="/create/">
          {{ uiLabels.createPoll }}
        </router-link>

        <router-link to="/about">{{ uiLabels.about }}</router-link>
        <router-link to="/faq">FAQ</router-link>
      </ResponsiveNav>
    </header>

    <main class="content-panel">
      <div class="intro">
        <p class="eyebrow">{{ uiLabels.guideTitle }}</p>

        <h1>{{ uiLabels['sales-pitch'] }}</h1>

        <p class="intro-description">
          {{ uiLabels.subHeading }}
        </p>

        <div class="join-poll">
          <label for="poll-id">{{ uiLabels.pollIdLabel }}</label>

          <input id="poll-id" v-model="newPollId" type="text" @input="showIdError = false">

          <p v-if="showIdError" class="error-message" role="alert">
            {{ uiLabels.pollIdRequired }}
          </p>

          <button type="button" class="button join-button" @click="joinPoll">
            {{ uiLabels.participatePoll }}
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <p class="brand-message">
          {{ uiLabels.brandMessage }}
        </p>
      </div>
    </main>
  </div>
</template>


<script>
import ResponsiveNav from '@/components/ResponsiveNav.vue';
import socket from '@/socket';

export default {
  name: 'StartView',
  components: {
    ResponsiveNav
  },
  data: function () {
    return {
      uiLabels: {},
      newPollId: "",
      showIdError: false,
      lang: localStorage.getItem("lang") || "en",
      hideNav: true
    }
  },
  created: function () {
    this._onUiLabels = labels => { this.uiLabels = labels; };
    socket.on("uiLabels", this._onUiLabels);
    socket.emit("getUILabels", this.lang);
  },
  beforeUnmount: function () {
    socket.off("uiLabels", this._onUiLabels);
  },

  methods: {
    joinPoll() {
      const id = this.newPollId.trim();

      if (id === "") {
        this.showIdError = true;
        return;
      }

      this.$router.push("/lobby/" + encodeURIComponent(id));
    },
    switchLanguage: function () {
      if (this.lang === "en") {
        this.lang = "sv"
      }
      else {
        this.lang = "en"
      }
      localStorage.setItem("lang", this.lang);
      socket.emit("getUILabels", this.lang);
    },
    toggleNav: function () {
      this.hideNav = !this.hideNav;
    }
  }
}
</script>


<style scoped>
.error-message {
  color: var(--theme-bg-color);
  font-size: 1rem;
}

button.join-button {
  border: none;
  font-family: inherit;
  cursor: pointer;
}

.start-layout {
  display: flex;
  flex-direction: column;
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

.brand-header {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.brand-header p {
  margin: 0;
}

.brand-name {
  font-family: 'Source Serif 4', Georgia, serif;
  font-size: 1.5rem;
}

.brand-subtitle {
  font-size: 0.75rem;
}

.menu-toggle {
  display: none;
  border: none;
  background: none;
  color: inherit;
  font-size: 1.5rem;
  cursor: pointer;
}

.content-panel {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 1.5rem;
  text-align: center;
}

.intro {
  width: 100%;
  max-width: 48rem;
}

h1 {
  font-size: 3rem;
}

.eyebrow {
  margin-bottom: 1.5rem;
  color: var(--theme-bg-color);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.125rem;
}

.intro-description {
  margin-top: 1.5rem;
  color: #656565;
  font-size: 1.25rem;
  line-height: 1.4;
}

.join-poll {
  display: grid;
  gap: 1rem;
  max-width: 30rem;
  margin: 3rem auto 0;
  font-size: 1.25rem;
}

.join-poll input {
  box-sizing: border-box;
  width: 100%;
  padding: 1.25rem;
  border: 1px solid #d8d8d8;
  border-radius: 0.5rem;
  font-size: 1.25rem;
  text-align: center;
}

.join-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 4.5rem;
  font-size: 1.5rem;
}

.brand-message {
  margin-top: 4rem;
  font-family: 'Source Serif 4', Georgia, serif;
  font-size: 1.4375rem;
}

/* Länkarna på en rad på större skärmar */
@media (min-width: 50.0625rem) {

  .topbar-nav,
  .topbar-nav :deep(ul) {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 1.5rem;
    margin: 0;
  }
}

@media (max-width: 50rem) {
  .topbar {
    padding: 1rem 1.5rem;
  }

  .menu-toggle {
    display: block;
  }

  .topbar-nav {
    width: 100%;
  }

  h1 {
    font-size: 2.5rem;
  }
}

@media (max-width: 30rem) {
  .join-button {
    min-height: 3rem;
    padding: 0.75rem 1rem;
    font-size: 1.125rem;
  }
}
</style>