import { registerPlugin } from '@capacitor/core';
import { exposeSynapse } from '@capacitor/synapse';

import type { GeolocationPlugin } from './definitions';

const Geolocation = registerPlugin<GeolocationPlugin>('Geolocation', {
  web: () => import('./web').then((m) => new m.GeolocationWeb()),
});

// The location button bundles the Native Islands runtime, so it is loaded on its own rather than with the plugin:
// bundlers then keep it out of the app's initial bundle. Custom elements upgrade whenever they are defined, so an
// <os-location-button> already in the page still becomes the button once this resolves.
void import('./location-button.js').then((m) => m.registerLocationButtonElement(Geolocation));
exposeSynapse();

export * from './definitions';
export { Geolocation };
