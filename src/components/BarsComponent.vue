<template>
  <div class="wrapper">
    <div class="bar-container" v-for="(item, index) in labels" v-bind:key="'a' + index">
      <div class="bar" v-bind:style="{ height: (data?.[item] || 0) * scale + 'rem' }">
        <span> {{ data?.[item] || 0 }} </span>
      </div>
      <div class="label" lang="sv">
        {{ uiLabels.programNames?.[item] || item }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BarsComponent',
  props: {
    uiLabels: {
      type: Object,
      default: () => ({})
    },
    labels: Array,
    data: Object
  },
  computed: {
    scale() {
      let highest = 0;

      for (const item of this.labels || []) {
        const value = this.data?.[item] || 0;

        if (value > highest) {
          highest = value;
        }
      }

      return Math.min(2, 12 / (highest || 1));
    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.wrapper {
  display: flex;
  gap: 1rem;
  padding-top: 2rem;
  overflow-x: auto;
}

.bar-container {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  flex: 1;
  min-width: 7rem;
  text-align: center;
}

.bar {
  position: relative;
  background-color: var(--theme-bg-color);
  border-radius: 0.5rem 0.5rem 0 0;
}

.bar span {
  position: absolute;
  top: -1.75rem;
  left: 0;
  width: 100%;
  color: var(--foreground-color);
}

.label {
  height: 8rem;
  margin-top: 0.75rem;
  overflow-y: auto;
  overflow-wrap: normal;
  word-break: normal;
  hyphens: none;
  font-size: 0.875rem;
  line-height: 1.4;
}
</style>