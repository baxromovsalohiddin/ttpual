import * as migration_20261129_101211_initial from './20261129_101211_initial';

export const migrations = [
  {
    up: migration_20261129_101211_initial.up,
    down: migration_20261129_101211_initial.down,
    name: '20261129_101211_initial'
  },
];
