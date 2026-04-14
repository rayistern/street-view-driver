// Physics constants — all speeds in m/s
export const MAX_SPEED_SLOW = 8.33;    // ~30 km/h
export const MAX_SPEED_NORMAL = 13.89; // ~50 km/h
export const MAX_SPEED_FAST = 27.78;   // ~100 km/h

export const ACCELERATION = 3.0;       // m/s² — rate of speed increase per second
export const DECELERATION = 5.0;       // m/s² — rate of speed decrease per second (braking)
export const COASTING_DECELERATION = 1.5; // m/s² — passive slowdown when no input
export const STEERING_RATE = 45.0;     // degrees per second at max speed

// Route / panorama constants
export const POLYLINE_INTERPOLATION_METERS = 10; // distance between interpolated route points
export const PANORAMA_RATE_LIMIT = 2;            // max panorama requests per second

// localStorage keys
export const SETTINGS_KEY = 'svds_settings';
export const ROUTES_KEY = 'svds_routes';

// Default application settings
export const DEFAULT_SETTINGS = {
  speedPreset: 'normal',   // 'slow' | 'normal' | 'fast'
  apiKey: '',
  showMiniMap: true,
  showSpeedometer: true,
  showCompass: true,
};

// Example routes — at least 3 across short/medium/long distances
export const EXAMPLE_ROUTES = [
  {
    id: 'example-short-001',
    label: 'Downtown Block (Short)',
    startAddress: 'Times Square, New York, NY',
    endAddress: 'Bryant Park, New York, NY',
    isExample: true,
  },
  {
    id: 'example-medium-001',
    label: 'Fisherman\'s Wharf to Golden Gate (Medium)',
    startAddress: 'Fisherman\'s Wharf, San Francisco, CA',
    endAddress: 'Golden Gate Bridge, San Francisco, CA',
    isExample: true,
  },
  {
    id: 'example-long-001',
    label: 'Santa Monica to Hollywood (Long)',
    startAddress: 'Santa Monica Pier, Santa Monica, CA',
    endAddress: 'Hollywood Sign, Los Angeles, CA',
    isExample: true,
  },
  {
    id: 'example-long-002',
    label: 'Chicago Lakefront Drive (Long)',
    startAddress: 'Navy Pier, Chicago, IL',
    endAddress: 'Jackson Park, Chicago, IL',
    isExample: true,
  },
];

// DOM element IDs
export const DOM_IDS = {
  // Screens
  WELCOME_SCREEN: 'welcome-screen',
  DRIVING_SCREEN: 'driving-screen',
  SETTINGS_SCREEN: 'settings-screen',
  COMPLETION_SCREEN: 'completion-screen',
  ERROR_SCREEN: 'error-screen',

  // Street view container
  STREET_VIEW: 'street-view',

  // HUD elements
  SPEED_INDICATOR: 'speed-indicator',
  COMPASS_INDICATOR: 'compass-indicator',
  DISTANCE_INDICATOR: 'distance-indicator',
  COVERAGE_GAP_OVERLAY: 'coverage-gap-overlay',
  LOADING_INDICATOR: 'loading-indicator',
  CONTROL_HINTS: 'control-hints',

  // Mini-map
  MINI_MAP: 'mini-map',

  // Welcome screen
  START_BUTTON: 'start-button',
  ROUTE_SELECT: 'route-select',
  API_KEY_INPUT: 'api-key-input',

  // Settings screen
  SETTINGS_BUTTON: 'settings-button',
  SETTINGS_FORM: 'settings-form',
  SPEED_PRESET_SELECT: 'speed-preset-select',
  SHOW_MINI_MAP_CHECKBOX: 'show-mini-map-checkbox',
  SAVE_SETTINGS_BUTTON: 'save-settings-button',
  CLOSE_SETTINGS_BUTTON: 'close-settings-button',

  // Completion screen
  COMPLETION_STATS: 'completion-stats',
  PLAY_AGAIN_BUTTON: 'play-again-button',

  // Error screen
  ERROR_MESSAGE: 'error-message',
  RETRY_BUTTON: 'retry-button',
};
