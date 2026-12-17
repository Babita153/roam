Roam 🌍




Roam is a cross-platform mobile application built with React Native and Expo for documenting travel journeys, exploring shopping experiences, and real-time chatting.

📋 Table of Contents

• Features
• Tech Stack
• Getting Started
• Environment Variables
• Project Structure
• Scripts
• Contributing
• License

✨ Features

• Travel Journeys: Capture, organize, and share travel logs and memories.
• Shopping: Browse and manage travel essentials and items.
• Real-Time Chat: Instant messaging and audio sharing powered by Firebase.
• Cross-Platform: Runs natively on iOS and Android.

🛠️ Tech Stack

• Framework: React Native & Expo
• Language: TypeScript
• Navigation: React Navigation
• Backend & Real-Time Database: Firebase (Authentication, Firestore/Realtime Database, Storage)
• Local Storage: AsyncStorage
• Icons: Ionicons (@react-native-vector-icons/ionicons)

🚀 Getting Started


Prerequisites

• Node.js (LTS recommended)
• npm or yarn
• Expo Go app (for quick device testing) or Xcode / Android Studio (for simulators/emulators)

Installation

1. Clone the repositorybash
git clone https://github.com/your-username/roam.git
cd roam
Use code with caution.
2. Install dependenciesbash
npm install
Use code with caution.
3. Set up environment variables (see Environment Variables below).
4. Start the development serverbash
npx expo start
Use code with caution.

Running on a Device or Simulator

• iOS Simulator: Press i in the terminal (requires macOS and Xcode).
• Android Emulator: Press a in the terminal (requires Android Studio).
• Physical Device: Scan the QR code displayed in the terminal using Expo Go (Android) or the Camera app (iOS).

🔐 Environment Variables

Create a .env file in the root directory and add your Firebase configuration credentials:
env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
Use code with caution.
Note: Make sure .env is listed in your .gitignore file so your credentials are never pushed to GitHub.

📂 Project Structure

Show Code
Download diagram SVG

📜 Scripts


Command	Description
npx expo start
	Starts the Expo development server
npx expo start --clear
	Starts the server and clears the Metro bundler cache
npx expo lint
	Runs ESLint to check for code style issues


🤝 Contributing

Contributions, issues, and feature requests are welcome!
1. Fork the project
2. Create your feature branch (git checkout -b feature/AmazingFeature)
3. Commit your changes (git commit -m 'Add some AmazingFeature')
4. Push to the branch (git push origin feature/AmazingFeature)
5. Open a Pull Request

📄 License

Distributed under the MIT License. See LICENSE for more information.
