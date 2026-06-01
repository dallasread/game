<template>
  <div class="header">
    <h1>{{title}}</h1>
  </div>
</template>

<style lang="sass">
@use './index.scss'
</style>

<script>
export default {
  props: ['title']
};
</script>
