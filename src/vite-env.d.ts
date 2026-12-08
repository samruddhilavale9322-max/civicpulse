/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FIREBASE_API_KEY?:"AIzaSyAUia_Rsc-u8pjNbyMo-U_5yASJbIF886k";
  readonly VITE_FIREBASE_AUTH_DOMAIN?:"civicpulse-6951f.firebaseapp.com";
  readonly VITE_FIREBASE_PROJECT_ID?:"civicpulse-6951f";
  readonly VITE_FIREBASE_STORAGE_BUCKET?:"civicpulse-6951f.appspot.com";
  readonly VITE_FIREBASE_MESSAGING_SENDER_ID?:"843424242424";
  readonly VITE_FIREBASE_APP_ID?:"1:843424242424:web:1234567890abcdef";

}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
