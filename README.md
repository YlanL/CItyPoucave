# Composition du projet 

# API
Le projet contient dans un même dépot la partie mobile et l'api.
Il est nécessaire d'utiliser l'api pour récupérer les données (sécurité)  
L'api est située dans le dossier /api. Il faut installer les dépendances avec  

```bash
npm install
``` 
puis

```bash
npm run dev
``` 
pour tester l'api, se rendre sur /health

# app mobile Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

Install a device on android studio, pixel 5 API version 12 recommanded

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

Start the app in android device : npm run android

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

## Database with Docker Compose

Start PostgreSQL with the schema and sample data:

```bash
docker compose up -d
```

Connect on `localhost:5432` with database `citypoucave`, user `citypoucave`,
and password `citypoucave_dev` by default. Override the password by setting
`POSTGRES_PASSWORD` in the environment before starting Compose.

The SQL initialization scripts run only when the database volume is first
created. Stop the database with `docker compose down`; its data remains in the
named volume.

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Conventions

Code on branches like 'dev-<feature-name>' or 'dev-<dev-name>'
Commits need to be done in english.
Then pull request on the 'dev' branch (1 reviewer required)
When a feature/group of feature is finished, we will PR on main.

Code needs to be written in english for methods, var, files names...
Comments can be done in french


## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
