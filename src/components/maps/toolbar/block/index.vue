<template>
  <li>
    <a href="#" draggable @dragstart="dragStart" @touchstart="dragStart">
      <span>{{block.type}} ({{block.name}})</span>
    </a>
  </li>
</template>

<script>
export default {
  props: ['block'],
  methods: {
    dragStart() {
      var _ = this;

      window.dragBlock = JSON.parse(JSON.stringify(_.block));
    }
  }
};
</script>
