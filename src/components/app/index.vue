<template>
  <div id="app">
    <Notifier :app="app" />
    <RouterView :app="app" />
    <Header title="Loading..." v-if="isLoading" />
  </div>
</template>

<style lang="sass">
@use './reset.scss'
@use './index.scss'
</style>

<script>
import { stateMerge } from '@/state-merge.mjs';
import { defaultRedirect } from './default-redirect.mjs';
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
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID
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

        var target = defaultRedirect(_.$route.path);
        if (target) {
          _.$router.push(target);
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

      _.me = me;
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
