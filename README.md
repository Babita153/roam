# Roam

Roam is a cross-platform mobile application built with **React Native** and **Expo**. It brings travel journaling, travel-essentials shopping, and real-time communication together in one mobile experience.

## Features

- **Travel Journeys:** Capture, organize, and share travel logs and memories.
- **Camera & Gallery:** Capture photos and browse saved travel memories.
- **Shopping:** Browse travel essentials, view product details, manage a wishlist and cart, and place orders.
- **Order Management:** View orders and order summaries.
- **Real-Time Chat:** One-to-one messaging with Firebase-powered real-time updates and audio-sharing support.
- **User Profile:** View and edit personal details and travel preferences.
- **Cross-Platform:** Designed to run on iOS and Android.

## App Screenshots

### Home & Travel Journeys

| Home | Home dashboard |
|---|---|
| ![Home screen](screenshots/home-screen.png) | ![Home dashboard](screenshots/home-dashboard.png) |

| My adventures | Create a journey |
|---|---|
| ![My adventures](screenshots/my-adventures.png) | ![Create a journey](screenshots/create-journey.png) |

| Camera capture | Gallery |
|---|---|
| ![Camera capture](screenshots/camera-capture.png) | ![Gallery](screenshots/gallery.png) |

### Shopping & Orders

| Shopping catalogue | Travel essentials |
|---|---|
| ![Shopping catalogue](screenshots/shopping-catalog.png) | ![Travel essentials](screenshots/home-travel-essentials.png) |

| Product details | Wishlist |
|---|---|
| ![Product details](screenshots/travel-essential-product.png) | ![Wishlist](screenshots/wishlist.png) |

| Cart | Checkout |
|---|---|
| ![Cart](screenshots/cart.png) | ![Checkout](screenshots/checkout.png) |

| Order confirmation | Orders |
|---|---|
| ![Order confirmation](screenshots/checkout-success.png) | ![Orders](screenshots/orders.png) |

| Order summary | Product detail |
|---|---|
| ![Order summary](screenshots/order-summary.png) | ![Product detail](screenshots/travel-essential-detail.png) |

### Profile & Chat

| Profile | Profile details |
|---|---|
| ![Profile](screenshots/profile.png) | ![Profile details](screenshots/profile-details.png) |

| Edit profile | Chat list |
|---|---|
| ![Edit profile](screenshots/edit-profile.png) | ![Chat list](screenshots/chat-list.png) |

| Chat conversation | New chat |
|---|---|
| ![Chat conversation](screenshots/chat-conversation.png) | ![New chat](screenshots/new-chat.png) |

## Tech Stack

- **Framework:** React Native, Expo
- **Language:** TypeScript
- **Navigation:** React Navigation
- **Backend & Real-Time Services:** Firebase Authentication, Cloud Firestore / Realtime Database, Firebase Storage
- **Local Storage:** AsyncStorage
- **Icons:** Ionicons (`@react-native-vector-icons/ionicons`)

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm or yarn
- Expo Go for quick device testing, or Xcode / Android Studio for simulators and emulators

### Installation

1. Clone the repository:

   ```bash
   git clone <your-repository-url>
   ```

2. Move into the project directory:

   ```bash
   cd roam
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the Expo development server:

   ```bash
   npx expo start
   ```

5. Open the app:
   - Scan the QR code with Expo Go on a compatible device, or
   - Press the relevant key in the Expo CLI to launch an available simulator/emulator.

> **Note:** Some native features and Firebase configuration may require a development build and platform-specific setup. Configure your Firebase project credentials and any required environment variables before running the app.

## Project Status

Roam combines travel journaling, shopping workflows, user profiles, and real-time chat in a single mobile application. The screenshots above show selected screens from the app.

## Screenshots Folder

All screenshots are stored in the [`screenshots/`](screenshots/) directory and are referenced using relative paths, so they will display correctly on GitHub.
