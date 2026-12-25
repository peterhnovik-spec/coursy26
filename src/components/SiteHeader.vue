<template>
    <header class="site-header">
        <div class="brand-header">
            <button v-if="collapsible" class="menu-toggle" type="button" :aria-expanded="!hideNav"
                :aria-label="uiLabels.menu" @click="hideNav = !hideNav">
                {{ hideNav ? '☰' : '✕' }}
            </button>

            <div>
                <p class="brand-name">{{ uiLabels.brandName }}</p>
                <p class="brand-subtitle">{{ uiLabels.brandSubject }}</p>
            </div>
        </div>

        <ResponsiveNav :hideNav="collapsible && hideNav" :class="{ 'mobile-menu': collapsible }">
            <router-link to="/create/">
                {{ uiLabels.createPoll }}
            </router-link>

            <router-link to="/about">
                {{ uiLabels.about }}
            </router-link>

            <router-link to="/faq">FAQ</router-link>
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
        },
        collapsible: Boolean
    },
    data() {
        return {
            hideNav: true
        };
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

.brand-subtitle {
    font-size: 0.75rem;
}

@media (min-width: 50.0625rem) {
    .site-header {
        padding: 0 1.5rem;
        align-items: stretch;
    }

    .site-header>div {
        padding: 1rem 0;
    }

    .site-header :deep(nav) {
        align-items: stretch;
    }

    .site-header :deep(nav a),
    .site-header :deep(nav button) {
        display: flex;
        align-items: center;
        padding: 1rem 1.5rem;
        ;
        border-radius: 0;
    }
}

.brand-header {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.menu-toggle {
  display: none;
  border: none;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 1.5rem;
  cursor: pointer;
}

.language-switch {
  display: flex;
  align-items: center;
  white-space: nowrap;
}

.language-switch button {
  padding: 0.5rem 0.75rem;
  border: none;
  border-radius: 0.5rem;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.language-switch button:hover,
.language-switch button:focus-visible {
  background-color: var(--background-color);
  color: var(--theme-bg-color);
}

@media (max-width: 50rem) {
  .site-header :deep(nav.mobile-menu) {
    order: 1;
  }

  .menu-toggle {
    display: block;
  }

  .site-header :deep(nav.mobile-menu) {
    width: 100%;
  }
}
</style>