// Qureshi Edits — IndexedDB Storage Helper
// Provides fallback storage when localStorage quota is exceeded
(function() {
  'use strict';

  window.QEIndexedDB = {
    DB_NAME: 'QureshiEditsDB',
    DB_VERSION: 1,
    STORE_NAME: 'storage',
    _db: null,

    async init() {
      if (this._db) return this._db;
      return new Promise((resolve, reject) => {
        const request = indexedDB.open(this.DB_NAME, this.DB_VERSION);
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          this._db = request.result;
          resolve(request.result);
        };
        request.onupgradeneeded = (event) => {
          const db = event.target.result;
          if (!db.objectStoreNames.contains(this.STORE_NAME)) {
            db.createObjectStore(this.STORE_NAME);
          }
        };
      });
    },

    async setItem(key, value) {
      try {
        await this.init();
        return new Promise((resolve, reject) => {
          const transaction = this._db.transaction([this.STORE_NAME], 'readwrite');
          const store = transaction.objectStore(this.STORE_NAME);
          const request = store.put(value, key);
          request.onsuccess = () => resolve();
          request.onerror = () => reject(request.error);
        });
      } catch (err) {
        // Fallback to localStorage on error
        try {
          localStorage.setItem(key, value);
        } catch (localErr) {
          console.error('Storage failed:', err);
        }
      }
    },

    async getItem(key) {
      try {
        await this.init();
        return new Promise((resolve, reject) => {
          const transaction = this._db.transaction([this.STORE_NAME], 'readonly');
          const store = transaction.objectStore(this.STORE_NAME);
          const request = store.get(key);
          request.onsuccess = () => resolve(request.result);
          request.onerror = () => reject(request.error);
        });
      } catch (err) {
        // Fallback to localStorage on error
        return localStorage.getItem(key);
      }
    },

    async removeItem(key) {
      try {
        await this.init();
        return new Promise((resolve, reject) => {
          const transaction = this._db.transaction([this.STORE_NAME], 'readwrite');
          const store = transaction.objectStore(this.STORE_NAME);
          const request = store.delete(key);
          request.onsuccess = () => resolve();
          request.onerror = () => reject(request.error);
        });
      } catch (err) {
        // Fallback to localStorage on error
        localStorage.removeItem(key);
      }
    }
  };
})();