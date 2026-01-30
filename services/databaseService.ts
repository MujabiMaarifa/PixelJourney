
import { VoiceProfile, UserRecordings } from '../types';

const DB_NAME = 'PixelJourneyDB';
const STORE_NAME = 'VoiceProfiles';
const DB_VERSION = 1;

/**
 * Initializes the IndexedDB
 */
const initDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

/**
 * Saves a voice profile to the database.
 * Since AudioBuffers can't be cloned directly, we store them as metadata and expect
 * the app to handle the in-memory reconstruction if needed, or we convert to Blobs.
 * For this implementation, we convert AudioBuffers to Float32Arrays for persistence.
 */
export const saveProfileToDB = async (profile: VoiceProfile): Promise<void> => {
  const db = await initDB();
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const store = tx.objectStore(STORE_NAME);

  // Convert recordings to a persistable format
  const persistableRecordings: Record<string, { data: Float32Array[]; sampleRate: number }> = {};
  
  for (const [id, buffer] of Object.entries(profile.recordings)) {
    if (buffer) {
      const channels = [];
      for (let i = 0; i < buffer.numberOfChannels; i++) {
        channels.push(buffer.getChannelData(i));
      }
      persistableRecordings[id] = {
        data: channels,
        sampleRate: buffer.sampleRate
      };
    }
  }

  const dataToStore = {
    ...profile,
    recordings: persistableRecordings
  };

  return new Promise((resolve, reject) => {
    const request = store.put(dataToStore);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

/**
 * Loads all profiles from the database and reconstructs AudioBuffers
 */
export const getAllProfilesFromDB = async (audioCtx: AudioContext): Promise<VoiceProfile[]> => {
  const db = await initDB();
  const tx = db.transaction(STORE_NAME, 'readonly');
  const store = tx.objectStore(STORE_NAME);

  return new Promise((resolve, reject) => {
    const request = store.getAll();
    request.onsuccess = () => {
      const rawProfiles = request.result;
      const reconstructedProfiles: VoiceProfile[] = rawProfiles.map(raw => {
        const reconstructedRecordings: UserRecordings = {};
        
        for (const [id, rec] of Object.entries(raw.recordings as any)) {
          const r = rec as { data: Float32Array[], sampleRate: number };
          const buffer = audioCtx.createBuffer(r.data.length, r.data[0].length, r.sampleRate);
          r.data.forEach((channelData, i) => {
            buffer.copyToChannel(channelData, i);
          });
          reconstructedRecordings[id] = buffer;
        }

        return {
          ...raw,
          recordings: reconstructedRecordings
        } as VoiceProfile;
      });
      resolve(reconstructedProfiles);
    };
    request.onerror = () => reject(request.error);
  });
};

export const deleteProfileFromDB = async (id: string): Promise<void> => {
  const db = await initDB();
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const store = tx.objectStore(STORE_NAME);
  return new Promise((resolve, reject) => {
    const request = store.delete(id);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};
