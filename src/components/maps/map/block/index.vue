<template>
    <div v-if="!block.hide" :class="'block ' + block.type" draggable @dragstart="dragStart" @contextmenu="remove" @click="click" :style="style">
      <template v-if="block.type === 'person'">
        {{block.icon || '^-^'}}
        <span class="name">{{block === app.me ? 'Me' : block.name}}</span>
      </template>
      <template v-if="block.type === 'portal'">
        [ ]
        <span class="name">{{block.name}}</span>
      </template>
      <template v-if="block.type !== 'person' && (block.icon || icon)">
        {{block.icon || icon}}
      </template>
    </div>
</template>

 <style lang="sass">
 @import '../../../app/variables.scss'
 @import './index.scss'
 </style>

<script>
import Vue from 'vue';
export default {
  props: ['app', 'block'],
  watch: {
    'app.me.position'() {
      var _ = this;

      if (_.block === _.app.me) {
        return;
      }

      var same = JSON.stringify(_.block.position) === JSON.stringify(_.app.me.position);

      if (_.block.boundary && same) {
        _.app.me.position = _.app.me.oldPosition;
      }

      if (!same) {
        return;
      }

      if (_.block.type === 'person' && _.block.conversation) {
        _.app.notify(`${_.block.name}: ${_.block.conversation[0].body}`);
      } else if (_.block.type === 'item' && !_.block.hide) {
        // TODO: Hide should be on user profile
        // _.block.hide = true;
        _.app.notify(`You collected a ${_.block.name}.`);
      } else if (_.block.type === 'portal') {
        if (_.app.mapId === _.block.portal) {
          _.app.notify(`You are already in ${_.block.name}.`);
        } else {
          _.app.setMap(_.block.portal, {
            title: _.block.name,
            blocks: {}
          });
          _.app.notify(`You found a portal to ${_.block.name}.`);
        }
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
      } else if (_.block.type == 'terrain') {
        return '|||';
      } else if (_.block.type == 'item') {
        return '\\()/';
      }

      return '';
    },
    style() {
      if (this.app.me === this.block) {
        return '';
      }

      var _ = this,
        x = ((_.block.position.x - _.app.me.position.x) * 70),
        y = ((_.block.position.y - _.app.me.position.y) * -70);

      return `left: calc(50% + ${x}px); top: calc(50% + ${y}px)`;
    }
  },
  methods: {
    dragStart() {
      var _ = this;
      window.dragBlock = _.block;
    },
    click() {
      var _ = this,
          name = prompt('What is the name of this thing?');

      if (name) {
        Vue.set(_.block, 'name', name);
      }

      if (_.block.type === 'portal') {
        var portal = prompt('Where does it go?');
        Vue.set(_.block, 'portal', portal);
      }

      if (_.block.type === 'person') {
        var icon = prompt('Which face?');
        Vue.set(_.block, 'icon', icon);
      }

      _.app.save();
    },
    remove(event) {
      event.preventDefault();

      var _ = this;

      for (var key in _.app.map.blocks) {
        if (_.app.map.blocks[key] === _.block) {
          Vue.delete(_.app.map.blocks, key);
          _.app.store.ref(`maps/${_.app.mapId}/blocks/${key}`).remove();
          return;
        }
      }
    }
  }
};
</script>
