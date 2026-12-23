# Fitness App

[![CI](https://github.com/Dagr02/fitness-app-mobile/actions/workflows/ci.yml/badge.svg)](https://github.com/Dagr02/fitness-app-mobile/actions/workflows/ci.yml)

A React Native app for creating training programmes and tracking workouts, built with Expo and TypeScript. It uses the [Fitness App backend](https://github.com/Dagr02/fitness-app-backend), a Spring Boot API.

## Features

- Registration and login, with access and refresh tokens
- Create, edit and delete training programmes
- Create your own exercises
- Log workouts and see progress on a dashboard

## Demo

- [Creating a programme (YouTube)](https://youtu.be/3mwuLC7Ln_M)
- [Dashboard (YouTube)](https://youtu.be/Cb_PgN6viSA)

| Login | Register | Workout |
|---|---|---|
| <img src="assets/login.png" width="200" alt="Login screen"/> | <img src="assets/register.png" width="200" alt="Register screen"/> | <img src="assets/workoutScreen.png" width="200" alt="Workout screen"/> |

## Run it locally

You need **Node.js 22**, **[Android Studio](https://developer.android.com/studio)** with an emulator, and the [backend](https://github.com/Dagr02/fitness-app-backend) running.

1. Clone the repository and install the packages:

   ```bash
   git clone https://github.com/Dagr02/fitness-app-mobile.git
   cd fitness-app-mobile
   npm ci
   ```

2. In `config/api.ts`, set `BASE_URL` to the address of your backend, such as `http://localhost:9090`.

3. Build the app and open it in the emulator:

   ```bash
   npx expo run:android
   ```

## Tests

```bash
npx tsc --noEmit
npx jest
```

GitHub Actions runs both on every pull request.
