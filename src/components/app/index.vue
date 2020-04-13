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
import sample from '@/components/maps/sample';
import Notifier from './notifier/index.vue';
import Header from '../header/index.vue';

var NOTIFIER, firebase;

export default {
  components: {
    Header,
    Notifier
  },
  data() {
    firebase = firebase || window.firebase.initializeApp({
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
      me: {},
      notifier: {},
      user: {},
      firebase: firebase,
      store: firebase.firestore(),
      isLoading: true
    };
  },
  mounted() {
    var _ = this;

    _.firebase.auth().setPersistence(window.firebase.auth.Auth.Persistence.SESSION).then(function(){
      return _.firebase.auth().signInAnonymously().then(function() {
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
      _.mapRef.update(_.map).catch(function() {
        _.mapRef.set(_.map);
      });
    },
    goToMap(id, data) {
      var _ = this,
        userId = firebase.auth().currentUser.uid;

      _.mapRef = _.store.collection('maps').doc(id);

      _.mapRef.onSnapshot(function(doc) {
        var map = doc.data();

        if (!map) {
          _.map = data;
          return _.save();
        }

        _.map = map;
        _.map.people = _.map.people || {};
        _.me = _.map.people[userId] = _.map.people[userId] || { position: [0, 0] };
        _.isLoading = false;
      });
    }
  }
};
</script>
