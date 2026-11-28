import * as migration_20261128_204305_inicial from './20261128_204305_inicial'

export const migrations = [
  {
    up: migration_20261128_204305_inicial.up,
    down: migration_20261128_204305_inicial.down,
    name: '20261128_204305_inicial',
  },
]
