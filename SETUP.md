# Setup Instructions

## Prerequisites
This project requires **Node.js** (v18 or higher) to be installed on your system.

### Installing Node.js on Windows:

1. **Download Node.js**:
   - Visit https://nodejs.org/
   - Download the LTS (Long Term Support) version
   - The installer includes npm (Node Package Manager)

2. **Run the installer**:
   - Double-click the downloaded .msi file
   - Follow the installation wizard
   - Accept the license agreement
   - Use default installation path
   - Make sure "Add to PATH" is checked

3. **Verify installation**:
   Open PowerShell or Command Prompt and run:
   ```bash
   node --version
   npm --version
   ```
   You should see version numbers for both commands.

## Running the Project

Once Node.js is installed, follow these steps:

1. **Open PowerShell or Command Prompt** in the project directory:
   ```bash
   cd C:\Users\shivam.dhyani\Downloads\TutorListing
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```
   This will download and install all required packages (React, Vite, Tailwind CSS, etc.)
   It may take 1-2 minutes depending on your internet connection.

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   - The terminal will display a URL (typically http://localhost:5173)
   - Hold Ctrl and click the URL, or copy it to your browser
   - The application will open and you can start using it!

## Alternative: Using VS Code Terminal

If you're using Visual Studio Code:
1. Open the project folder in VS Code
2. Press `` Ctrl + ` `` (backtick) to open the integrated terminal
3. Run the same commands as above

## Troubleshooting

**If you see "npm is not recognized"**:
- Node.js is not installed or not in PATH
- Close and reopen your terminal after installing Node.js
- Restart your computer if needed

**If port 5173 is already in use**:
- Vite will automatically use the next available port (5174, 5175, etc.)
- Check the terminal output for the actual URL

**If you see dependency errors**:
- Delete the `node_modules` folder
- Delete `package-lock.json`
- Run `npm install` again

## Building for Production

To create a production-ready build:
```bash
npm run build
```

The optimized files will be in the `dist` folder.

To preview the production build:
```bash
npm run preview
```

## Need Help?

Refer to README.md for full documentation and feature details.
