import Constants from 'expo-constants';
import { Platform } from 'react-native';
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import {
  initializeAuth,
  getReactNativePersistence,
  browserSessionPersistence,
} from 'firebase/auth';

// Firebase config
const extra = Constants?.expoConfig?.extra || {};

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_API_KEY || extra.apiKey,
  authDomain: process.env.EXPO_PUBLIC_AUTH_DOMAIN || extra.authDomain,
  projectId: process.env.EXPO_PUBLIC_PROJECT_ID || extra.projectId,
  storageBucket: process.env.EXPO_PUBLIC_STORAGE_BUCKET || extra.storageBucket,
  messagingSenderId: process.env.EXPO_PUBLIC_MESSAGING_SENDER_ID || extra.messagingSenderId,
  appId: process.env.EXPO_PUBLIC_APP_ID || extra.appId,
  databaseURL: process.env.EXPO_PUBLIC_DATABASE_URL || extra.databaseURL,
  measurementId: process.env.EXPO_PUBLIC_MEASUREMENT_ID || extra.measurementId,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const persistence =
  Platform.OS === 'web'
    ? browserSessionPersistence
    : getReactNativePersistence(ReactNativeAsyncStorage);

export const auth = initializeAuth(app, { persistence });

export const database = getFirestore();
