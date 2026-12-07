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
  gap: 1.5rem;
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
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }

  nav.hide {
    display: none;
  }
}
</style>