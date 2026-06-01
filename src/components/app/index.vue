<template>
  <div id="app">
    <Notifier :app="app" />
    <RouterView :app="app" />
    <Header title="Loading..." v-if="isLoading" />
  </div>
</template>

<style lang="sass">
@import './variables.scss'
@import './reset.scss'
@import './index.scss'
</style>

<script>
import Vue from 'vue';
import { stateMerge } from 'vue-object-merge';
import Notifier from './notifier/index.vue';
import Header from '../header/index.vue';

var NOTIFIER;

export default {
  components: {
    Header,
    Notifier
  },
  data() {
    window.fb = window.fb || window.firebase.initializeApp({
      apiKey: process.env.VUE_APP_FIREBASE_API_KEY,
      authDomain: process.env.VUE_APP_FIREBASE_AUTH_DOMAIN,
      databaseURL: process.env.VUE_APP_FIREBASE_DATABASE_URL,
      projectId: process.env.VUE_APP_FIREBASE_PROJECT_ID,
      storageBucket: process.env.VUE_APP_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.VUE_APP_FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.VUE_APP_FIREBASE_APP_ID
    });

    window.store = window.store || window.fb.database();

    window.app = this;
    this.app = this;

    return {
      map: {},
      me: {
        position: {
          x: 0,
          y: 0
        }
      },
      notifier: {},
      user: {},
      firebase: window.fb,
      store: window.store,
      isLoading: false
    };
  },
  mounted() {
    var _ = this;

    _.firebase.auth().setPersistence(window.firebase.auth.Auth.Persistence.LOCAL).then(function(){
      return _.firebase.auth().signInAnonymously().then(function(data) {
        _.userId = data.user.uid;

        if (_.$router.currentRoute.path.indexOf('/maps/readton') === -1) {
          _.$router.push('/maps/readton');
        }
      });
    }).catch(function(error) {
      alert(error.message);
    });
  },
  methods: {
    move(x, y) {
      var _ = this;
      _.me.oldPosition = { x: _.me.position.x, y: _.me.position.y };
      _.me.position = { x: x, y: y };
      _.store.ref(`${_.mapPath}/blocks/${_.userId}`).set(_.me);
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
    setMap(id, data) {
      var _ = this;

      if (_.mapRef) {
        // _.store.ref(`${_.mapPath}/blocks/${_.userId}.hide`).set(true);
        _.mapRef.off('value', _.updateMap);
      }

      _.isLoading = true;
      _.mapId = id;
      _.mapPath = `maps/${id}`;
      _.mapRef = _.store.ref(_.mapPath);

      _.mapRef.once('value').then(function(snapshot) {
        var map = snapshot.val();

        _.map = map || data;
        _.resetPosition();
        _.isLoading = false;
        _.save();

        _.mapRef.on('value', _.updateMap(_));
      });
    },
    updateMap(_) {
      return function _updateMap(snapshot) {
        stateMerge(_.map, snapshot.val());
        // Vue.set(_, 'map', _.map);
      };
    },
    resetPosition() {
      var _ = this,
        start = _.app.find(_.map.blocks, function(block) {
          return block.type === 'start';
        }), me;

      _.map.blocks[_.userId] = me = _.map.blocks[_.userId] || {};

      me.type = 'person';
      me.hide = false;
      me.boundary = true;
      me.position = me.position || (start ? start.position : { x: 0, y: 0 });

      Vue.set(_, 'me', me);
    },
    find(items, func) {
      for (var key in items) {
        if (func(items[key])) {
          return items[key];
        }
      }
    }
  }
};
</script>
