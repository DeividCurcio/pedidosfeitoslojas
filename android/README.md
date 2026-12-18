# Android + Firebase (`pedidos-marketplace`)

Pacote padrão: **`com.deividcurcio.pedidosmarketplace`**

## Registrar o app Android

1. Abra o [Firebase Console](https://console.firebase.google.com/) → projeto **pedidos-marketplace**.
2. **Project settings** → **Your apps** → **Add app** → Android.
3. Package name: `com.deividcurcio.pedidosmarketplace`
4. O arquivo real `android/app/google-services.json` já foi gerado via CLI para o app
   `1:466794436632:android:6e7d0701fd1fba3160cb6d` (pacote `com.deividcurcio.pedidosmarketplace`).
   O `.example` permanece só como referência de formato.

Para regenerar via CLI:

```bash
npx -y firebase-tools@latest use pedidos-marketplace
npx -y firebase-tools@latest apps:list
npx -y firebase-tools@latest apps:sdkconfig ANDROID 1:466794436632:android:6e7d0701fd1fba3160cb6d -o android/app/google-services.json
```

## SHA-1 / SHA-256 (Google Sign-in e Phone Auth no Android)

No Console → Project settings → seu app Android → **Add fingerprint**:

```bash
# Debug keystore (desenvolvimento)
keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android -keypass android
```

Para release, use o keystore de produção do Play App Signing / upload key.

## Próximo passo (Capacitor / app nativo)

Este repositório ainda é a web app. Quando empacotar com Capacitor:

1. `npx cap add android`
2. Copie `google-services.json` para `android/app/`
3. Aplique o plugin Google Services no Gradle do app Android
