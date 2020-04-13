<template>
  <div class="toolbar">
    <ul>
      <ToolbarBlock
        v-for="block in blocks"
        :key="block.name"
        :block="block"
      />
    </ul>
  </div>
</template>

 <style lang="sass">
 @import '../../app/variables.scss';
 @import './index.scss';
 </style>

<script>
import ToolbarBlock from './block/index.vue';

export default {
  components: {
    ToolbarBlock
  },
  data() {
    return {
      blocks: [{
        type: 'item',
        name: 'Easter Egg'
      }, {
        type: 'person',
        name: 'Person #1',
        boundary: true,
        conversation: [{
          body: 'Yellow!'
        }]
      }, {
        type: 'portal',
        name: 'Swindon',
        portal: 'swindon'
      }, {
        type: 'terrain',
        name: 'Grass'
      }, {
        type: 'terrain',
        name: 'Rock',
        icon: '^^^',
        boundary: true
      }, {
        type: 'animal',
        name: 'Monster',
        icon: 'ò-ó',
        boundary: true,
        conversation: [{
          body: 'Are you ready to fight?'
        }]
      }]
    };
  }
};
</script>
