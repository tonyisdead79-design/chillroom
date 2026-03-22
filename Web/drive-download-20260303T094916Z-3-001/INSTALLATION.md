# INSTALLATION GUIDE

## Step 1: Install Node.js

### Windows Users

1. Go to https://nodejs.org/
2. Download the LTS version (Long Term Support)
3. Run the installer and follow the prompts
4. Choose "Add to PATH" during installation
5. Verify installation by opening PowerShell and running:
   ```
   node --version
   npm --version
   ```

## Step 2: Install Dependencies

After Node.js is installed, open PowerShell in the project directory:

```powershell
npm install
```

This will install all required packages including:
- React 18
- Vite
- Tailwind CSS
- PostCSS
- Autoprefixer

## Step 3: Start Development Server

```powershell
npm run dev
```

The application will automatically open at `http://localhost:5173`

## Step 4: Build for Production (Optional)

```powershell
npm run build
```

This creates an optimized build in the `dist` folder.

## Troubleshooting

### "npx is not recognized"
- Node.js is not installed. Follow Step 1 above.
- Restart your terminal after installing Node.js.

### "npm install fails"
- Make sure you have internet connection
- Delete `node_modules` folder and `package-lock.json`, then try again
- Try: `npm cache clean --force`

### Port 5173 already in use
- The port is used by another application
- Vite will automatically try the next available port
- Or kill the process using port 5173

## System Requirements

- Windows 10 or later
- Node.js 16.0.0 or higher
- 500MB free disk space
- Modern web browser (Chrome, Firefox, Edge, Safari)

## Next Steps

1. Install Node.js from nodejs.org
2. Run `npm install` in this directory
3. Run `npm run dev`
4. Open http://localhost:5173 in your browser
5. Enjoy MindfulLearning! 🎉
