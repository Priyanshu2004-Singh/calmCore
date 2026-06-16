# CalmCore - Mental Wellness Community App

CalmCore is a React Native mobile application focused on mental wellness and community support. It provides a safe, anonymous space for users to share their thoughts, journal their feelings, and connect with others in a supportive environment.

## Features

- **Anonymous Community Chat**: Connect with others in a safe, moderated environment
- **Personal Wellness Journal**: Track your mental health journey with private or public journal entries
- **Breathing Exercises**: Access guided breathing exercises for stress relief
- **Crisis Support**: Quick access to crisis resources and support
- **Wellness Challenges**: Participate in community wellness activities
- **AI Chat Support**: Get immediate support through our AI-powered chat system
- **Anonymous Consultation**: Seek professional help while maintaining privacy

## Technology Stack

- **Frontend**: React Native
- **Backend**: Node.js with Express
- **Database**: SQL
- **Authentication**: JWT-based secure authentication
- **UI Framework**: Custom dark-themed components
- **Icons**: Material Community Icons

## Getting Started

### Prerequisites

- Node.js 14.0 or later
- npm or Yarn
- React Native development environment
- XCode (for iOS development)
- Android Studio (for Android development)

### Installation

1. Clone the repository:
   ```sh
   git clone https://github.com/Priyanshu2004-Singh/calmCore.git
   cd CalmCore
   ```

2. Install dependencies:
   ```sh
   npm install
   # or
   yarn install
   ```

3. Install iOS dependencies:
   ```sh
   cd ios
   bundle install
   bundle exec pod install
   cd ..
   ```

### Running the App

#### Start the Backend Server:
```sh
cd Backend
npm start
```

#### Run the Mobile App:

For iOS:
```sh
npm run ios
# or
yarn ios
```

For Android:
```sh
npm run android
# or
yarn android
```

## Development Setup

### Environment Configuration

1. Create a `.env` file in the root directory
2. Set up required environment variables:
   ```
   API_URL=your_backend_url
   ```

### Directory Structure

```
CalmCore/
├── assets/           # Images and static assets
├── Backend/          # Node.js backend server
├── Components/       # Reusable React Native components
├── screens/         # Main application screens
├── themes/          # Theme configuration
├── utils/           # Utility functions
└── ios/ & android/  # Native platform code
```

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
