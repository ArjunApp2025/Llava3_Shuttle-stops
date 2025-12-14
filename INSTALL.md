# Installation Guide

## Quick Installation

### Option 1: Using Git

```bash
# Clone the repository
git clone <repository-url>
cd LLava_3

# Install dependencies
npm install

# Start development server
npm run dev
```

### Option 2: Download ZIP

1. Download the repository as a ZIP file
2. Extract to your desired location
3. Open terminal in the extracted folder
4. Run:
   ```bash
   npm install
   npm run dev
   ```

## System Requirements

- **Node.js**: Version 16.0.0 or higher
- **npm**: Version 8.0.0 or higher (comes with Node.js)
- **Operating System**: Windows, macOS, or Linux

### Checking Your Node.js Version

```bash
node --version
```

If you don't have Node.js installed, download it from [nodejs.org](https://nodejs.org/)

## Step-by-Step Installation

### 1. Install Node.js

Visit [nodejs.org](https://nodejs.org/) and download the LTS (Long Term Support) version for your operating system.

**Windows:**
- Download the `.msi` installer
- Run the installer and follow the prompts
- Restart your terminal/command prompt

**macOS:**
- Download the `.pkg` installer
- Run the installer
- Or use Homebrew: `brew install node`

**Linux:**
```bash
# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Or use your package manager
sudo apt install nodejs npm
```

### 2. Verify Installation

```bash
node --version
npm --version
```

Both commands should show version numbers.

### 3. Install Project Dependencies

Navigate to the project folder and run:

```bash
npm install
```

This will:
- Download all required packages
- Create a `node_modules` folder
- Generate a `package-lock.json` file

**Expected output:**
```
added 500+ packages, and audited 500+ packages in 30s
```

### 4. Start Development Server

```bash
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 5. Open in Browser

Open your browser and navigate to:
```
http://localhost:5173
```

## Common Issues

### Issue: "command not found: npm"

**Solution:** Node.js is not installed or not in your PATH. Reinstall Node.js and restart your terminal.

### Issue: "EACCES: permission denied"

**Solution:** On macOS/Linux, you may need to use `sudo` or fix npm permissions:
```bash
# Fix npm permissions (recommended)
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
```

### Issue: "Cannot find module"

**Solution:** Delete `node_modules` and reinstall:
```bash
rm -rf node_modules
npm install
```

### Issue: Port 5173 already in use

**Solution:** Use a different port:
```bash
npm run dev -- --port 3000
```

Or kill the process using port 5173:
```bash
# macOS/Linux
lsof -ti:5173 | xargs kill

# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

## Production Build

To create a production build:

```bash
npm run build
```

This creates a `dist/` folder with optimized files ready for deployment.

## Next Steps

- Read the [README.md](README.md) for feature documentation
- Check the project structure in the README
- Customize routes in `src/mapData.ts`
- Modify styling in component files

## Getting Help

If you encounter issues:
1. Check this installation guide
2. Review the [README.md](README.md)
3. Check Node.js and npm versions
4. Open an issue on the repository



