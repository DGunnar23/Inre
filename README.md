# INRE – mental training app

Ett Expo/React Native-startprojekt för appen **INRE**. Projektet använder varumärkets färger, symbolik och tonalitet: inre styrka, tydlig målsättning och djupt fokus.

## Innehåll

- Hemskärm med dagens pass och rekommenderade övningar
- Fokuspass med timer, start/paus, återställning och andningsinstruktioner
- Målskärm med veckovana, progress och långsiktigt mål
- Profilsida med varumärkesyta och användarmått
- Appikon och varumärkesboard i `assets/`

## Kom igång

```bash
npm install
npx expo start
```

Öppna sedan appen i Expo Go, iOS Simulator eller Android Emulator.

## Rekommenderad alternativ setup

Skapa gärna ett nytt Expo-projekt först och kopiera in filerna om du vill ha senaste mallstrukturen:

```bash
npx create-expo-app@latest inre-app --template blank-typescript
cd inre-app
npx expo install expo-linear-gradient
```

Kopiera därefter in `App.tsx`, `src/`, `assets/`, `app.json`, `tsconfig.json` och `babel.config.js` från detta paket.

## Designvärden

- **Midnattsblå** `#0D1B2A`
- **Djup petrol** `#1E3D4D`
- **Ljus sand** `#F2EDE4`
- **Energi-guld** `#D4AF37`

## Nästa utvecklingssteg

- Spara mål och passhistorik med AsyncStorage eller SQLite
- Lägg till notiser för dagliga fokuspass
- Bygg onboarding med målformulär
- Koppla ljudspår för andning och meditation
- Lägg till autentisering och molnsynk
