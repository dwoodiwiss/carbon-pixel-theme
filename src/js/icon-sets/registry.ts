/**
 * Every hand-drawn icon batch, in priority order. When two batches draw the
 * same name, the earlier one wins (and the core set in icon-data.ts beats all
 * of them). `npm run build:icons` reports any names drawn twice.
 */
import { CORE_ACTIONS } from './core-actions.js';
import { NAVIGATION_LAYOUT_ICONS } from './navigation-layout.js';
import { STATUS_FEEDBACK } from './status-feedback.js';
import { FILES_DOCUMENTS } from './files-documents.js';
import { PEOPLE_COMMUNICATION } from './people-communication.js';
import { DATA_CHARTS_ICONS } from './data-charts.js';
import { DEVICES_CLOUD_DEV_ICONS } from './devices-cloud-dev.js';
import { COMMERCE_BUSINESS } from './commerce-business.js';
import { MEDIA_EDITING } from './media-editing.js';
import { weatherNatureAi } from './weather-nature-ai.js';

export interface IconSet {
  id: string;
  title: string;
  icons: Record<string, string[]>;
}

export const HAND_DRAWN_SETS: IconSet[] = [
  { id: 'core-actions', title: 'Core actions', icons: CORE_ACTIONS },
  { id: 'navigation-layout', title: 'Navigation and layout', icons: NAVIGATION_LAYOUT_ICONS },
  { id: 'status-feedback', title: 'Status and feedback', icons: STATUS_FEEDBACK },
  { id: 'files-documents', title: 'Files and documents', icons: FILES_DOCUMENTS },
  { id: 'people-communication', title: 'People and communication', icons: PEOPLE_COMMUNICATION },
  { id: 'data-charts', title: 'Data and charts', icons: DATA_CHARTS_ICONS },
  { id: 'devices-cloud-dev', title: 'Devices, cloud and dev', icons: DEVICES_CLOUD_DEV_ICONS },
  { id: 'commerce-business', title: 'Commerce and business', icons: COMMERCE_BUSINESS },
  { id: 'media-editing', title: 'Media and editing', icons: MEDIA_EDITING },
  { id: 'weather-nature-ai', title: 'Weather, nature and AI', icons: weatherNatureAi },
];
