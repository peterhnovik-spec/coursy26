<template>
  <div class="wrapper">
    <div class="bar-container" v-for="(item, index) in labels" v-bind:key="'a' + index">
      <div class="bar" :style="{
        '--bar-height': (data?.[item] || 0) * scale + 'rem',
        '--bar-width': (data?.[item] || 0) * scale / 12 * 100 + '%'}">
        <span> {{ data?.[item] || 0 }} </span>
      </div>
      <div class="label">
        <template v-if="(uiLabels.programNames?.[item] || item) === 'Informationsteknologi'">
          Informations-<br>teknologi
        </template>

        <template v-else>
          {{ uiLabels.programNames?.[item] || item }}
        </template>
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
  display: grid;
  gap: 0.5rem;
  width: 100%;
}

.bar-container {
  display: grid;
  grid-template-columns: 45% minmax(0, 1fr);
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 2rem 0.5rem 0;
  border-bottom: 1px solid #dedede;
}

.bar-container:last-child {
  border-bottom: none;
}

.label {
  grid-column: 1;
  grid-row: 1;
  overflow-wrap: anywhere;
  font-size: 0.875rem;
  line-height: 1.4;
}

.bar {
  grid-column: 2;
  grid-row: 1;
  position: relative;
  width: var(--bar-width);
  height: 1rem;
  border-radius: 0.25rem;
  background-color: var(--theme-bg-color);
}

.bar span {
  position: absolute;
  top: 50%;
  left: calc(100% + 0.5rem);
  transform: translateY(-50%);
  color: var(--foreground-color);
  font-size: 0.875rem;
}
</style>