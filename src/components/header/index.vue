<template>
  <div class="header">
    {{title}}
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
