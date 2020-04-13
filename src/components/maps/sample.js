export default {
  title: 'Readton',
  blocks: [{
    id: Math.random(),
    hide: false,
    type: 'start',
    position: [0, 0]
  }, {
    id: Math.random(),
    hide: false,
    type: 'portal',
    portal: 'poketown',
    name: 'Poketown',
    position: [0, 1],
    target: 345
  }, {
    id: Math.random(),
    hide: false,
    type: 'person',
    position: [2, 2],
    name: 'Bob',
    boundary: true,
    actions: ['talk', 'fight', 'share', 'read'],
    conversation: [{
      body: 'Hi there!'
    }]
  }, {
    id: Math.random(),
    hide: false,
    type: 'item',
    position: [-3, 3],
    name: 'Blue Easter Egg'
  }, {
    id: Math.random(),
    hide: false,
    type: 'terrain',
    position: [-1, 4]
  }, {
    id: Math.random(),
    hide: false,
    type: 'portal',
    portal: 'jungle',
    name: 'The Jungle',
    position: [-6, -5],
    target: 345
  }, {
    id: Math.random(),
    hide: false,
    type: 'person',
    position: [7, 2],
    name: 'Sonia',
    boundary: true,
    actions: ['talk', 'fight', 'share', 'read'],
    conversation: [{
      body: 'How are you doing?'
    }]
  }, {
    id: Math.random(),
    hide: false,
    type: 'item',
    position: [7, 3],
    name: 'Red Easter Egg'
  }, {
    id: Math.random(),
    hide: false,
    type: 'item',
    position: [3, -10],
    name: 'Purple Easter Egg'
  }, {
    id: Math.random(),
    hide: false,
    type: 'item',
    position: [7, 13],
    name: 'Orange Easter Egg'
  }, {
    id: Math.random(),
    hide: false,
    type: 'terrain',
    position: [10, 4]
  }],
  people: {}
};
