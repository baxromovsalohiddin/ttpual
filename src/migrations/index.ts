import * as migration_20261129_101211_initial from './20261129_101211_initial';
import * as migration_20261129_104925_blob_storage from './20261129_104925_blob_storage';
import * as migration_20261129_111748_study_tracks from './20261129_111748_study_tracks';
import * as migration_20261129_131647_media_upload_simplify from './20261129_131647_media_upload_simplify';

export const migrations = [
  {
    up: migration_20261129_101211_initial.up,
    down: migration_20261129_101211_initial.down,
    name: '20261129_101211_initial',
  },
  {
    up: migration_20261129_104925_blob_storage.up,
    down: migration_20261129_104925_blob_storage.down,
    name: '20261129_104925_blob_storage',
  },
  {
    up: migration_20261129_111748_study_tracks.up,
    down: migration_20261129_111748_study_tracks.down,
    name: '20261129_111748_study_tracks',
  },
  {
    up: migration_20261129_131647_media_upload_simplify.up,
    down: migration_20261129_131647_media_upload_simplify.down,
    name: '20261129_131647_media_upload_simplify'
  },
];
