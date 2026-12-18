# Android + Firebase (`pedidos-marketplace`)

Pacote padrão: **`com.deividcurcio.pedidosmarketplace`**

## Registrar o app Android

1. Abra o [Firebase Console](https://console.firebase.google.com/) → projeto **pedidos-marketplace**.
2. **Project settings** → **Your apps** → **Add app** → Android.
3. Package name: `com.deividcurcio.pedidosmarketplace`
4. Baixe `google-services.json` e coloque em `android/app/google-services.json` (não use o `.example`).

Via CLI (com login):

```bash
npx firebase-tools use pedidos-marketplace
npx firebase-tools apps:create android com.deividcurcio.pedidosmarketplace --display-name "Pedidos Marketplace"
npx firebase-tools apps:sdkconfig ANDROID <APP_ID> -o android/app/google-services.json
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
