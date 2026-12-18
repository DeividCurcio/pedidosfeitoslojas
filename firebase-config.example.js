/**
 * Copie este arquivo para firebase-config.js e preencha com o SDK config
 * do app Web no projeto Firebase `pedidos-marketplace`:
 *
 *   npx firebase-tools login
 *   npx firebase-tools use pedidos-marketplace
 *   npx firebase-tools apps:sdkconfig WEB
 *
 * Ou no Console: Project settings → Your apps → Web app → Config.
 * A apiKey do cliente Web é pública por design; proteja os dados com
 * firestore.rules (somente o próprio usuário autenticado).
 */
window.FIREBASE_CONFIG = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'pedidos-marketplace.firebaseapp.com',
  projectId: 'pedidos-marketplace',
  storageBucket: 'pedidos-marketplace.firebasestorage.app',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
  measurementId: 'YOUR_MEASUREMENT_ID'
};
