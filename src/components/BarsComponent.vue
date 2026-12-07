<template>
  <div class="wrapper">
    <div class="bar-container" v-for="(item, index) in labels" v-bind:key="'a' + index">
      <div class="bar" v-bind:style="{ height: (data?.[item] || 0) * 2 + 'rem' }">
        <span> {{ data?.[item] || 0 }} </span>
      </div>
      <div class="label">
        {{ item }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BarsComponent',
  props: {
    labels: Array,
    data: Object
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
  flex-shrink: 0;
  width: 9rem;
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
  overflow-wrap: anywhere;
  font-size: 0.875rem;
  line-height: 1.4;
}
</style>