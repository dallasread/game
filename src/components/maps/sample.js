export default {
  title: 'Readton',
  blocks: {
    0: {
      hide: false,
      type: 'start',
      position: { x: 0, y: 0 }
    },
    1: {
      hide: false,
      type: 'portal',
      portal: 'poketown',
      name: 'Poketown',
      position: { x: 0, y: 1 },
      target: 345
    },
    2: {
      hide: false,
      type: 'person',
      position: { x: 2, y: 2 },
      name: 'Bob',
      boundary: true,
      actions: ['talk', 'fight', 'share', 'read'],
      conversation: [{
        body: 'Hi there!'
      }]
    },
    3: {
      hide: false,
      type: 'item',
      position: { x: -3, y: 3 },
      name: 'Blue Easter Egg'
    },
    4: {
      hide: false,
      type: 'terrain',
      position: { x: -1, y: 4 }
    },
    5: {
      hide: false,
      type: 'portal',
      portal: 'jungle',
      name: 'The Jungle',
      position: { x: -6, y: -5 },
      target: 345
    },
    6: {
      hide: false,
      type: 'person',
      position: { x: 7, y: 2 },
      name: 'Sonia',
      boundary: true,
      actions: ['talk', 'fight', 'share', 'read'],
      conversation: [{
        body: 'How are you doing?'
      }]
    },
    7: {
      hide: false,
      type: 'item',
      position: { x: 7, y: 3 },
      name: 'Red Easter Egg'
    },
    8: {
      hide: false,
      type: 'item',
      position: { x: 3, y: -10 },
      name: 'Purple Easter Egg'
    },
    9: {
      hide: false,
      type: 'item',
      position: { x: 7, y: 13 },
      name: 'Orange Easter Egg'
    },
    10: {
      hide: false,
      type: 'terrain',
      position: { x: 10, y: 4 }
    }
  }
};
