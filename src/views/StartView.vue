<template>
  <div class="start-layout">
    <aside class="brand-panel">
      <header class="brand-header">
        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="!hideNav"
          aria-label="uiLabels.menu"
          @click="toggleNav"
        >
          {{ hideNav ? '☰' : '✕' }}
        </button>

        <div>
          <p class="brand-name">{{ uiLabels.brandName }}</p>
          <p class="brand-subtitle">{{ uiLabels.brandSubject }}</p>
        </div>
      </header>

      <ResponsiveNav :hideNav="hideNav">
        <button type="button" @click="switchLanguage">
          {{ uiLabels.changeLanguage }}
        </button>

        <router-link to="/create/">
          {{ uiLabels.createPoll }}
        </router-link>

        <a href="">{{ uiLabels.about }}</a>
        <a href="">FAQ</a>
      </ResponsiveNav>

      <p class="brand-message">
        {{ uiLabels.brandMessage }}
      </p>
    </aside>

    <main class="content-panel">
      <div class="intro">
        <p class="eyebrow">{{ uiLabels.guideTitle }}</p>

        <h1>{{ uiLabels['sales-pitch'] }}</h1>

        <p class="intro-description">
          {{ uiLabels.subHeading }}
        </p>

        <div class="join-poll">
          <label for="poll-id">{{ uiLabels.pollIdLabel }}</label>

          <input
            id="poll-id"
            v-model="newPollId"
            type="text"
          >

          <router-link
              class="button"
              :to="'/lobby/' + newPollId"
          >
            {{ uiLabels.participatePoll }}
            <span aria-hidden="true">→</span>
          </router-link>
        </div>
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
      lang: localStorage.getItem( "lang") || "en",
      hideNav: true
    }
  },
  created: function () {
    this._onUiLabels = labels => { this.uiLabels = labels; };
    socket.on( "uiLabels", this._onUiLabels);
    socket.emit("getUILabels", this.lang);
  },
  beforeUnmount: function () {
    socket.off( "uiLabels", this._onUiLabels );
  },

  methods: {
    switchLanguage: function() {
      if (this.lang === "en") {
        this.lang = "sv"
      }
      else {
        this.lang = "en"
      }
      localStorage.setItem( "lang", this.lang );
      socket.emit( "getUILabels", this.lang );
    },
    toggleNav: function () {
      this.hideNav = ! this.hideNav;
    }
  }
}
</script>


<style scoped>
.start-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100vh;
}

.brand-panel {
  display: flex;
  flex-direction: column;
  padding: 3rem;
  background-color: var(--theme-bg-color);
  color: var(--theme-fg-color);
}

.brand-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
}

.brand-name {
  font-family: 'Source Serif 4', Georgia, serif;
  font-size: 1.5rem;
}

.brand-subtitle {
  margin-top: 0.25rem;
  font-size: 0.75rem;
}

.brand-message {
  margin-top: auto;
  padding-top: 3rem;
  font-family: 'Source Serif 4', Georgia, serif;
  font-size: 1.4375rem;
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
  padding: 6rem 3rem;
}

.intro {
  max-width: 34.5rem;
  margin: 0 auto;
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
  font-size: 1.0625rem;
  line-height: 1.4;
}

.join-poll {
  display: grid;
  gap: 1rem;
  margin-top: 3rem;
}

.join-poll input {
  width: 100%;
  padding: 1rem;
  border: 1px solid #d8d8d8;
  border-radius: 0.5rem;
}

@media (max-width: 50rem) {
  .start-layout {
    grid-template-columns: 1fr;
  }

  .brand-panel,
  .content-panel {
    padding: 1.5rem;
  }

  .menu-toggle {
    display: block;
  }

  h1 {
    font-size: 2.5rem;
  }
}
</style>