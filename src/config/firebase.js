import { initializeApp } from 'firebase/app';  //connect the application to the firebase server 
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
    apiKey: "AIzaSyAlxcg-v6uFXjItcZm9pi1JCYroSo5itsc",
    authDomain: "synclifeauth.firebaseapp.com", 
    projectId: "synclifeauth",
    storageBucket: "synclifeauth.firebasestorage.app",
    messagingSenderId: "440721057220",
    appId: "1:440721057220:ios:1e203c2aadd9733aceb091",
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
});

