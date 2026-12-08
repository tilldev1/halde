import * as migration_20261208_171614_initial from './20261208_171614_initial';

export const migrations = [
  {
    up: migration_20261208_171614_initial.up,
    down: migration_20261208_171614_initial.down,
    name: '20261208_171614_initial'
  },
];
