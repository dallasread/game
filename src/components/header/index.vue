<template>
  <div class="header">
    <h1>{{title}}</h1>
  </div>
</template>

<style lang="sass">
@import '../app/variables.scss';
@import './index.scss';
</style>

<script>
export default {
  props: ['title']
};
</script>
