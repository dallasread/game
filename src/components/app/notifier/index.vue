<template>
  <p class="notifier" v-if="app.notifier.message">
    {{app.notifier.message}}
  </p>
</template>

<style lang="sass">
@use './index.scss'
</style>

<script>
export default {
  props: ['app']
};
</script>
