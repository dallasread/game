<template>
  <div class="controls">
    <div class="dpad" ref="dpad" @touchstart="startTimeout" @touchend="stopTimeout" @touchmove="updatePosition"></div>
    <!-- <div class="a"></div>
    <div class="b"></div> -->
  </div>
</template>

 <style lang="sass">
 @import '../../../app/variables.scss'
 @import './index.scss'
 </style>

<script>
var TIMEOUT;
// import Vue from 'vue';
export default {
  props: ['app'],
  mounted() {
    var _ = this;
    _.dpad = {
      // top: _.$refs.dpad.offsetTop,
      // right: _.$refs.dpad.offsetLeft + _.$refs.dpad.offsetWidth,
      // bottom: _.$refs.dpad.offsetTop + _.$refs.dpad.offsetHeight,
      // left: _.$refs.dpad.offsetLeft,
      centerX: _.$refs.dpad.offsetLeft + (_.$refs.dpad.offsetWidth / 2),
      centerY: _.$refs.dpad.offsetTop + (_.$refs.dpad.offsetHeight / 2),
      deltaX: 0,
      deltaY: 0
    };

    console.log(_.dpad)
  },
  methods: {
    startTimeout(event) {
      var _ = this;

      if (event) {
        _.updatePosition(event);
      }

      console.log('start')
      TIMEOUT = setTimeout(function() {
        console.log(_.dpad.deltaX, _.dpad.deltaY)

        _.savePosition();
        _.startTimeout();
      }, 300);
    },

    stopTimeout() {
      var _ = this;
      console.log('end')
      clearTimeout(TIMEOUT);
      _.savePosition();
    },

    savePosition() {
      var _ = this;
console.log(_.dpad)
      _.app.move(_.app.me.position.x + _.dpad.deltaX, _.app.me.position.y + _.dpad.deltaY);
      _.dpad.deltaX = 0;
      _.dpad.deltaY = 0;
    },

    updatePosition(event) {
      var _ = this,
          VARIANCE = 20;

      if (event.touches[0].pageX < _.dpad.centerX - VARIANCE) {
        console.log('left')
        _.dpad.deltaX -= 1;
      } else if (event.touches[0].pageX > _.dpad.centerX + VARIANCE) {
        console.log('right')
        _.dpad.deltaX += 1;
      }

      if (event.touches[0].pageY < _.dpad.centerY - VARIANCE) {
        console.log('up')
        _.dpad.deltaY += 1;
      } else if (event.touches[0].pageY > _.dpad.centerY + VARIANCE) {
        console.log('down')
        _.dpad.deltaY -= 1;
      }
    }
  }
};
</script>
