<h1 align="center">
  React Native Chat App
   
  [![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
  [![Firebase](https://img.shields.io/badge/Firebase-039BE5?style=for-the-badge&logo=firebase&logoColor=white)](https://firebase.google.com/)
  [![Expo](https://img.shields.io/badge/Expo-1C1E24?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
</h1>

> **A real-time mobile chat application I built with React Native + Expo and Firebase.**  
> This is my personal hands-on project — it shows how I plan, build, test, and ship a full mobile product.

---

### 🏷️ Table of Contents
- [ℹ️ About this project](#ℹ️-about-this-project)
- [💡 Why I built it](#-why-i-built-it)
- [⚡ Features](#-features)
- [🧱 Architecture & Tech Stack](#-architecture--tech-stack)
  - [Why these choices?](#why-these-choices)
- [🧠 Challenges I faced & how I solved them](#-challenges-i-faced--how-i-solved-them)
- [💾 How to run it locally](#-how-to-run-it-locally)
- [🔐 Environment Variables](#-environment-variables)
- [🧰 Development Scripts](#-development-scripts)
- [✅ Testing & Quality](#-testing--quality)
- [🪟 Screenshots](#-screenshots)
  - [Login & Signup](#login--signup)
  - [Chats & Users](#chats--users)
  - [Settings & More](#settings--more)
  - [Chat Experience](#chat-experience)
  - [Other](#other)
- [📝 Technologies & Credits](#-technologies--credits)
- [📌 Roadmap / What's next](#-roadmap--whats-next)

---

## ℹ️ About this project

This is a **real-time mobile chat application** I developed as a student project. It lets users:

- create an account and log in,
- send text messages, pictures, and videos,
- chat one-on-one or in groups,
- receive local notifications for new messages,
- and manage their profile and account.

It is built with **React Native** and **Expo**, and powered by **Firebase** (Auth, Firestore, Storage) for authentication and real-time messaging. The app runs on both Android and iOS from a single codebase.

> [!NOTE]
> Scroll to the [Screenshots](#-screenshots) section to see the app in action.

---

## 💡 Why I built it

I wanted a project that would push me to learn the **full mobile development lifecycle** — not just writing UI, but:

- managing navigation and complex screen state,
- integrating a cloud backend with real-time sync,
- handling media uploads and local notifications,
- writing tests and keeping the codebase maintainable,
- and understanding what it takes to keep a large app working as its dependencies evolve (including a major Expo SDK migration).

This project is my proof of that learning.

---

## ⚡ Features

| Feature                 | Description                                                                                           |
| :---------------------- | :---------------------------------------------------------------------------------------------------- |
| **Signup and Login**    | Firebase Email/Password sign-in. Users can register with an email and password.                       |
| **Send Text Message**   | Essential core messaging.                                                                             |
| **Send Picture**        | Send images without losing quality.                                                                   |
| **Send Video**          | Capture or pick videos and play them inline inside the chat.                                          |
| **Group Chat**          | Send messages to multiple people at the same time.                                                    |
| **Delete Chat**         | Hold and select chats to delete them.                                                                 |
| **Delete Account**      | Delete your account from settings.                                                                    |
| **Real-Time Chat**      | Chats update instantly as new messages arrive (Firestore real-time listeners).                         |
| **Local Notifications** | Incoming chat messages can trigger local notifications while the app is running.                       |
| **Users List**          | Registered users listed alphabetically so you can start a new chat.                                    |
| **Note to Self**        | Create personal notes by messaging yourself.                                                          |

---

## 🧱 Architecture & Tech Stack

**Stack overview:**

- **Runtime / UI:** React Native (0.88) + Expo SDK 58, React 19
- **Navigation:** React Navigation (native stack + bottom tabs)
- **Backend:** Firebase (Auth, Firestore, Storage) — Web SDK v9
- **Media:** expo-image-picker, expo-video, react-native-gifted-chat
- **Persistence:** AsyncStorage (e.g. unread badge counts)
- **Notifications:** expo-notifications (local notifications)
- **Quality:** Jest + Testing Library, ESLint (Airbnb), Prettier, expo-doctor

**Project structure (screen-first):**

```
src/
├── App.js                        # Root providers + navigation container
├── config/
│   ├── constants.js              # Shared app constants
│   └── firebase.js               # Firebase client init
├── contexts/
│   ├── AuthenticatedUserContext.js  # Single source of truth for auth state
│   └── UnreadMessagesContext.js     # Unread badge counts (persisted)
├── screens/                      # Login, SignUp, Chats, Chat, Users, Group,
│   └── ...                       # Settings, Profile, Account, Help, About, ChatInfo
├── components/                   # ContactRow, Cell, ChatHeader, ChatMenu, MessageVideo
├── services/
│   ├── chatService.js            # Direct/group chat creation, soft delete
│   └── notificationService.js    # Notification permissions + local notifications
└── utils/
    └── chat.js                   # Shared formatting helpers (initials, display names, previews)
```

### Why these choices?

- **Expo over bare React Native:** it handled native tooling for me, so I could focus on app logic — great for iterating fast.
- **Firebase over writing my own backend:** real-time syncing and auth are hard to get right; Firebase gives production-grade pieces I could integrate cleanly.
- **Context for auth/unread state** instead of a heavy state library — it keeps state simple and predictable for an app this size.
- **Single source of truth for auth** via `AuthenticatedUserContext`, subscribed once with `onAuthStateChanged`, avoiding duplicate listeners.
- **Centralized chat mutations** in `chatService.js` so delete/create flows are easy to reason about and to test.
- **`FlatList`** for chat/user/group lists for better rendering on large datasets.

---

## 🧠 Challenges I faced & how I solved them

A short list of real problems I hit and how I approached them — a good conversation starter for interviews.

1. **Expo SDK migration (54 → 58).** I upgraded the whole project to the latest stable Expo SDK while keeping the UI and behavior identical. This meant aligning React Native/React versions, updating Expo libraries to their SDK-58-compatible releases, and resolving what changed in the new RN core.
2. **`InteractionManager` removed in React Native 0.88.** After upgrading, the React Navigation *stack* navigator crashed because the new RN core removed `InteractionManager`. I fixed it with a small, faithful shim that restores the removed API (using `requestIdleCallback`), loaded before React Navigation runs — no navigation rewrite needed, and tests/doctor all pass.
3. **Keeping native modules in sync.** I learned to use `expo-doctor` and `expo install` for version-conflict detection, so every native dependency matches the SDK instead of guessing versions.
4. **Writing tests for React Native components.** I set up Jest with the `jest-expo` preset and wrote unit + component tests (e.g. chat formatting helpers and a rendered `ContactRow` path).

---

## 💾 How to run it locally

### Prerequisites

- [Git](https://git-scm.com)
- [Node.js](https://nodejs.org/en/download/) 20+ and npm
- The **Expo Go** app on your phone (or an Android/iOS emulator)
- Firebase project credentials (see [Environment Variables](#-environment-variables))

### Quick start

```bash
# 1. Clone and enter the project
git clone https://github.com/Chiragprajapat003/chatzy.git
cd chatzy

# 2. Install dependencies
npm install

# 3. Create .env with your Firebase keys (see below)
#    (copy the template and fill in your own values)

# 4. Run checks
npm test
npm run lint

# 5. Start the Expo dev server
npm start
```

Then scan the QR code with **Expo Go** (phone and computer on the same Wi-Fi), or press `a` for an Android emulator / `w` for web.

> [!TIP]
> This project targets **Expo SDK 58**, so use a current version of the **Expo Go** app (or an SDK 58-compatible development client).
>
> If the phone can't connect, try `npx expo start --tunnel` to work across networks.

> [!WARNING]
> You must create a `.env` file before the app can connect to Firebase — otherwise it will fail at startup.

---

## 🔐 Environment Variables

Create a `.env` file in the project root with your Firebase public values (used by `app.config.js`):

```bash
EXPO_PUBLIC_API_KEY=
EXPO_PUBLIC_AUTH_DOMAIN=
EXPO_PUBLIC_PROJECT_ID=
EXPO_PUBLIC_STORAGE_BUCKET=
EXPO_PUBLIC_MESSAGING_SENDER_ID=
EXPO_PUBLIC_APP_ID=
EXPO_PUBLIC_MEASUREMENT_ID=
EXPO_PUBLIC_EAS_PROJECT_ID=
```

These are read from `app.config.js` and exposed under `expo.extra` for the app at runtime.

---

## 🧰 Development Scripts

```bash
npm start        # Start Expo dev server
npm run android  # Native Android dev run (not a release build)
npm run ios      # Native iOS run
npm run web      # Expo web
npm test         # Jest unit/component tests
npm run lint     # ESLint
npm run format   # Prettier

# Android release builds
npm run build:android:local           # Local Android release APK
npm run build:android:local:clean     # Clean + rebuild the local APK
npm run build:android:eas:preview     # EAS preview APK
npm run build:android:eas:production  # EAS production build
```

---

## ✅ Testing & Quality

I keep a quality baseline so the app stays reliable as I add features:

- `npm test` — Jest with the Expo preset (unit + component tests)
- `npm run lint` — ESLint (Airbnb config) across `src/`
- `npx expo-doctor` — validates Expo package compatibility and native-module expectations

Current test coverage includes:

- Shared chat formatting and helper logic in `src/utils/chat.js`
- A basic rendered interaction path for `src/components/ContactRow.js`

Before opening a PR or submitting, run:

```bash
npm test
npm run lint
npx expo-doctor
```

---

## 🪟 Screenshots

### **Login & Signup**
|                   Login                   |                  Signup                   |
| :---------------------------------------: | :---------------------------------------: |
| <img src="./media/ss1.jpeg"  width="250"> | <img src="./media/ss2.jpeg"  width="250"> |

### **Chats & Users**
|                   Chats                   |                   Users                   |                Group Chat                 |               Delete Chats                |
| :---------------------------------------: | :---------------------------------------: | :---------------------------------------: | :---------------------------------------: |
| <img src="./media/ss3.jpeg"  width="250"> | <img src="./media/ss4.jpeg"  width="250"> | <img src="./media/ss5.jpeg"  width="250"> | <img src="./media/ss7.jpeg"  width="250"> |

### **Settings & More**
|                 Settings                  |                  Profile                  |                    Help                    |                  Account                   |
| :---------------------------------------: | :---------------------------------------: | :----------------------------------------: | :----------------------------------------: |
| <img src="./media/ss8.jpeg"  width="250"> | <img src="./media/ss9.jpeg"  width="250"> | <img src="./media/ss10.jpeg"  width="250"> | <img src="./media/ss11.jpeg"  width="250"> |

### **Chat Experience**
|                Emoji Panel                 |                Note to Self                |              Main Chat Screen              |                 Chat Info                  |
| :----------------------------------------: | :----------------------------------------: | :----------------------------------------: | :----------------------------------------: |
| <img src="./media/ss12.jpeg"  width="250"> | <img src="./media/ss13.jpeg"  width="250"> | <img src="./media/ss14.jpeg"  width="250"> | <img src="./media/ss15.jpeg"  width="250"> |

### **Other**
|             Message Indicator              |
| :----------------------------------------: |
| <img src="./media/ss16.jpeg"  width="250"> |

---

## 📝 Technologies & Credits

Built with:

- [Expo](https://expo.dev/) (SDK 58)
- [React](https://react.dev/) & [React Native](https://reactnative.dev/)
- [Firebase](https://firebase.google.com/) (Auth, Firestore, Storage)
- [React Navigation](https://reactnavigation.org/)
- [react-native-gifted-chat](https://github.com/FaridSafi/react-native-gifted-chat)
- [react-native-emoji-modal](https://github.com/staltz/react-native-emoji-modal)
- [AsyncStorage](https://github.com/react-native-async-storage/async-storage)
- [expo-notifications](https://docs.expo.dev/versions/latest/sdk/notifications/)

---

## 📌 Roadmap / What's next

Things I'd like to add or improve next:

- [ ] Push notifications (beyond local notifications) via FCM
- [ ] Message likes/reactions and read receipts (typing indicators)
- [ ] Image caching and offline message queue
- [ ] Profile pictures / avatars upload
- [ ] End-to-end encryption for 1:1 chats
- [ ] Dark-mode theme support

