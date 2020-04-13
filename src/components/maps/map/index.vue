<template>
  <div class="map" @drop="drop" ondragover="event.preventDefault()">
    <Block v-for="block in map.blocks" :key="'block-' + block.id" :app="app" :block="block" />
    <Me />
  </div>
</template>

 <style lang="sass">
 @import '../../app/variables.scss';
 @import './index.scss';
 </style>

<script>
import Me from '../me/index.vue';
import Block from './block/index.vue';

var BLOCK_SIZE = 70;

export default {
  components: {
    Block,
    Me
  },
  props: ['app', 'map'],
  mounted() {
    var _ = this;

    document.addEventListener('keydown', function(e) {
      var code = e.which || e.keyCode || 0;

      if (code === 38) {
        _.app.move(_.app.me.position[0], _.app.me.position[1] + 1);
        _.app.notify();
      } else if (code === 39) {
        _.app.move(_.app.me.position[0] + 1, _.app.me.position[1]);
        _.app.notify();
      } else if (code === 40) {
        _.app.move(_.app.me.position[0], _.app.me.position[1] - 1);
        _.app.notify();
      } else if (code === 37) {
        _.app.move(_.app.me.position[0] - 1, _.app.me.position[1]);
        _.app.notify();
      }
    });
  },
  methods: {
    drop(event) {
      event.preventDefault();

      var _ = this,
        block = window.dragBlock,
        topBarHeight = document.getElementsByClassName('header')[0].scrollHeight,
        toolBarWidth = document.getElementsByClassName('toolbar')[0].scrollWidth,
        x0 = (window.innerWidth / 2) - toolBarWidth,
        x = _.app.me.position[0] + Math.floor((event.clientX + (BLOCK_SIZE / 2) - x0) / BLOCK_SIZE) - 1,
        y0 = (window.innerHeight / 2) - topBarHeight,
        y = _.app.me.position[1] - Math.floor((event.clientY + (BLOCK_SIZE / 2) - y0) / BLOCK_SIZE) + 1;

      block.id = block.id || Math.random();
      block.position = [x, y];

      if (_.app.map.blocks.indexOf(block) === -1) {
        _.app.map.blocks.push(block);
      }

      _.app.save();
    }
  }
};
</script>
