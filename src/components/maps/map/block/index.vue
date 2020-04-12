<template>
  <div class="block-wrapper" v-if="!block.hide">
    <div :class="'block ' + block.type" draggable @dragstart="dragStart" :style="style">
      {{block.icon || icon}}
    </div>
  </div>
</template>

 <style lang="sass">
 @import '../../../app/variables.scss';
 @import './index.scss';
 </style>

<script>
export default {
  props: ['app', 'block'],
  watch: {
    'app.position'(value, oldValue) {
      var _ = this;

      if (_.block.boundary && _.block.position.toString() === value.toString()) {
        _.app.position = oldValue;
      }

      if (_.block.position.toString() !== value.toString()) {
        return;
      }

      if (_.block.type === 'person' && _.block.conversation) {
        _.app.notify(`${_.block.name}: ${_.block.conversation[0].body}`);
      } else if (_.block.type === 'item' && !_.block.hide) {
        // TODO: Hide should be on user profile
        _.block.hide = true;
        _.app.save();
        _.app.notify(`You collected a ${_.block.name}.`);
      } else if (_.block.type === 'portal') {
        _.app.notify(`You found a portal to ${_.block.name}.`);
      } else if (_.block.type === 'animal') {
        _.app.notify(`${_.block.name}: ${_.block.conversation[0].body}`);
      }
    }
  },
  computed: {
    icon() {
      var _ = this;

      if (_.block.type == 'item') {
        return '()';
      } else if (_.block.type == 'portal') {
        return '[ ]';
      } else if (_.block.type == 'terrain') {
        return '~~~';
      } else if (_.block.type == 'item') {
        return '\\()/';
      } else if (_.block.type == 'person') {
        return '-_-';
      } else if (_.block.type == 'start') {
        return '';
      }

      return _.block.type;
    },
    style() {
      var _ = this,
        x = (_.block.position[0] - _.app.position[0]) * 50,
        y = (_.block.position[1] - _.app.position[1]) * -50;

      return `margin-left: ${x}px; margin-top: ${y}px`;
    }
  },
  methods: {
    dragStart() {
      var _ = this;

      window.dragBlock = _.block;
    }
  }
};
</script>
