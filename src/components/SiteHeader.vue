<template>
  <header class="site-header">
    <div>
      <p class="brand-name">{{ uiLabels.brandName }}</p>
      <p>{{ uiLabels.brandSubject }}</p>
    </div>

    <ResponsiveNav>
      <router-link to="/">
        ← {{ uiLabels.backHome }}
      </router-link>

      <router-link to="/create/">
        {{ uiLabels.createPoll }}
      </router-link>

      <router-link to="/about">
        {{ uiLabels.about }}
      </router-link>

      <router-link to="/faq">FAQ</router-link>

      <button type="button" @click="$emit('change-language')">
        {{ uiLabels.changeLanguage }}
      </button>
    </ResponsiveNav>
  </header>
</template>


<script>
import ResponsiveNav from './ResponsiveNav.vue';

export default {
  components: {
    ResponsiveNav
  },
  props: {
    uiLabels: {
      type: Object,
      required: true
    }
  },
  emits: ['change-language']
};
</script>


<style scoped>
.site-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  padding: 1rem 1.5rem;
  background-color: var(--theme-bg-color);
  color: var(--theme-fg-color);
}

.brand-name {
  font-family: 'Source Serif 4', Georgia, serif;
  font-size: 1.5rem;
}
</style>