import * as migration_20261219_043731 from './20261219_043731';
import * as migration_20261220_003108 from './20261220_003108';
import * as migration_20261220_005326 from './20261220_005326';
import * as migration_20261220_012054 from './20261220_012054';
import * as migration_20261220_013231 from './20261220_013231';
import * as migration_20261220_035507 from './20261220_035507';

export const migrations = [
  {
    up: migration_20261219_043731.up,
    down: migration_20261219_043731.down,
    name: '20261219_043731',
  },
  {
    up: migration_20261220_003108.up,
    down: migration_20261220_003108.down,
    name: '20261220_003108',
  },
  {
    up: migration_20261220_005326.up,
    down: migration_20261220_005326.down,
    name: '20261220_005326',
  },
  {
    up: migration_20261220_012054.up,
    down: migration_20261220_012054.down,
    name: '20261220_012054',
  },
  {
    up: migration_20261220_013231.up,
    down: migration_20261220_013231.down,
    name: '20261220_013231',
  },
  {
    up: migration_20261220_035507.up,
    down: migration_20261220_035507.down,
    name: '20261220_035507'
  },
];
