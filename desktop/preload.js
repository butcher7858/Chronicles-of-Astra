const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('ASTRA_PLATFORM', 'exe');
contextBridge.exposeInMainWorld('ASTRA_DESKTOP', true);
