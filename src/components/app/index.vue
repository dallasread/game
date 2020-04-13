<template>
  <div id="app">
    <Notifier :app="app" />
    <Header title="Loading..." v-if="isLoading" />
    <RouterView v-else :app="app" />
  </div>
</template>

<style lang="sass">
@import './variables.scss';
@import './reset.scss';
@import './index.scss';
</style>

<script>
import Vue from 'vue';
import sample from '@/components/maps/sample';
import Notifier from './notifier/index.vue';
import Header from '../header/index.vue';

var NOTIFIER;

export default {
  components: {
    Header,
    Notifier
  },
  data() {
    var firebase = window.firebase.initializeApp({
      apiKey: 'AIzaSyDl1KwjZzNt-hLAhRNb8xw2w0C7PvKDVaU',
      authDomain: 'game-ac252.firebaseapp.com',
      databaseURL: 'https://game-ac252.firebaseio.com',
      projectId: 'game-ac252',
      storageBucket: 'game-ac252.appspot.com',
      messagingSenderId: '875866009004',
      appId: '1:875866009004:web:665ae93d413b2fe2aade09'
    });

    window.app = this;
    this.app = this;

    return {
      map: {},
      me: {
        position: [0, 0]
      },
      notifier: {},
      user: {},
      firebase: firebase,
      store: firebase.firestore(),
      isLoading: true
    };
  },
  mounted() {
    var _ = this;

    _.firebase.auth().setPersistence(window.firebase.auth.Auth.Persistence.LOCAL).then(function(){
      return _.firebase.auth().signInAnonymously().then(function(data) {
        _.userId = data.user.uid;
        _.goToMap('readton', sample);
      });
    }).catch(function(error) {
      alert(error.message);
    });
  },
  methods: {
    move(x, y) {
      var _ = this;
      _.me.position = [x, y];
      _.save();
    },
    notify(str) {
      var _ = this;

      if (!str) {
        _.notifier = {};
        clearTimeout(NOTIFIER);
        return;
      }

      _.notifier = {
        message: str
      };

      NOTIFIER = setTimeout(function() {
        _.notifier = {};
      }, 5000);
    },
    save() {
      var _ = this;

      _.mapRef.set(_.map);
    },
    goToMap(id, data) {
      var _ = this;

      _.mapRef = _.store.collection('maps').doc(id);

      _.mapRef.get().then(function(doc) {
        var map = doc.data();

        _.map = map || data;
        _.resetPosition();
        _.isLoading = false;
        _.save();

        _.mapRef.onSnapshot(function(doc) {
          Vue.config.optionMergeStrategies.computed(_.map, doc.data());
        });
      });
    },
    resetPosition() {
      var _ = this,
        start = _.map.blocks.find(function(block) {
          return block.type === 'start';
        });

      _.map.people = _.map.people || {};
      _.me.position = _.map.people[_.userId] ? _.map.people[_.userId].position : (start ? start.position : [0, 0]);
      _.map.people[_.userId] = _.me;
    }
  }
};
</script>
