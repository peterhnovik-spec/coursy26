<template>
  <nav v-bind:class="{'hide': hideNav}">
    <slot>
    </slot>
  </nav>
</template>

<script>

export default {
  name: 'ResponsiveNav',
  props: {
      hideNav: Boolean
  }
}
</script>

<style scoped>
nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0;
}

nav :slotted(a),
nav :slotted(button) {
  padding: 0.5rem 0;
  border: none;
  background: none;
  color: var(--theme-fg-color);
  font: inherit;
  text-decoration: none;
  cursor: pointer;
}

@media (max-width: 50rem) {
  nav {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    gap: 0;
  }

  nav.hide {
    display: none;
  }
}
nav :slotted(a),
nav :slotted(button) {
  padding: 0.5rem 0.75rem;
  border-radius: 0.5rem;
  text-decoration: none;
  transition: background-color 0.2s, color 0.2s;
}

nav :slotted(a:hover),
nav :slotted(button:hover),
nav :slotted(a:focus-visible),
nav :slotted(button:focus-visible),
nav :slotted(a.router-link-exact-active) {
  background-color: var(--background-color);;
  color: var(--theme-bg-color);
  text-decoration: none;
}
</style>