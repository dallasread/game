<template>
  <p class="notifier" v-if="app.notifier.message">
    {{app.notifier.message}}
  </p>
</template>

<style lang="sass">
@import '../variables.scss';
@import './index.scss';
</style>

<script>
export default {
  props: ['app']
};
</script>
