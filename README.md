# Pumpkin Game - RIK

## Introduction
This is a slot game project developed on the Cocos Creator platform (version 2.4.5). The project includes various slot mini-games with different themes and integrates a networking system to connect with a server.

## Key Features
- **Diverse Slot Themes**:
  - Racing (Duaxe)
  - Treasure (Khotang)
  - Ghost Town (Thitranmaquai)
- **Network System**: Handles connections, sending/receiving packets with the server.
- **UI/UX System**: History popups, leaderboards, and gameplay guides.
- **Jackpot System**: Notifications and effects for big wins.

## Installation and Setup

### Requirements
- Cocos Creator 2.4.5
- Node.js (for installing dependencies if needed)

### Installation Steps
1. Clone this repository to your local machine.
2. Open Cocos Creator Dashboard and import the project from this directory.
3. Install dependencies (if any):
   ```bash
   npm install
   ```
4. Open the project in Cocos Creator Editor.

### Build and Run
- Use the Build function in Cocos Creator to publish the game to Web, Android, or iOS platforms.
- Test directly in a browser via the Editor.

## Main Folder Structure
- `assets/`: Contains all game resources (images, sounds, prefabs, scripts).
  - `Slot1/`: Main directory for the current slot game.
    - `Slot1Script/`: TypeScript source code for game logic.
    - `duaxe/`, `khotang/`, `thitranmaquai/`: Resources for specific slot themes.
- `packages/`: Extension packages for the editor.
- `library/`: Cocos Creator library folder (typically not committed to git).

## Technologies Used
- Engine: Cocos Creator 2.4.5
- Language: TypeScript
