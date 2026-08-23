import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
    measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

let auth = null;
let db = null;

if (firebaseConfig.apiKey) {
    try {
        const app = initializeApp(firebaseConfig);
        auth = getAuth(app);
        db = getFirestore(app);

        // App Check hardens Firestore/Auth against scripted abuse (spam, scraping).
        // It requires a reCAPTCHA v3 site key registered in the Firebase console.
        // Loaded dynamically so the heavy app-check bundle stays out of the
        // critical firebase chunk.
        const recaptchaSiteKey = import.meta.env.VITE_FIREBASE_RECAPTCHA_SITE_KEY;
        if (recaptchaSiteKey) {
            import("firebase/app-check")
                .then(({ initializeAppCheck, ReCaptchaV3Provider }) => {
                    initializeAppCheck(app, {
                        provider: new ReCaptchaV3Provider(recaptchaSiteKey),
                        isTokenAutoRefreshEnabled: true,
                    });
                })
                .catch((appCheckErr) => {
                    console.warn('Firebase App Check initialization failed:', appCheckErr.message);
                });
        }
    } catch (err) {
        console.warn('Firebase initialization failed:', err.message);
    }
} else {
    console.warn('Firebase config missing — auth/db disabled. Set VITE_FIREBASE_* env vars.');
}

export { auth, db };
