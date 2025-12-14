# Git Repository Setup

Your project has been initialized with Git and is ready to connect to a remote repository.

## Current Status

✅ Git repository initialized
✅ Initial commit created
✅ Branch set to `main`
✅ All files committed

## Connect to Remote Repository

### Option 1: Connect to Existing Repository

If you already have a GitHub/GitLab/Bitbucket repository:

```bash
# Add remote repository
git remote add origin <your-repository-url>

# Example for GitHub:
# git remote add origin https://github.com/your-username/lax-shuttle-dashboard.git
# OR
# git remote add origin git@github.com:your-username/lax-shuttle-dashboard.git

# Push to remote
git push -u origin main
```

### Option 2: Create New Repository on GitHub

1. **Create a new repository on GitHub:**
   - Go to https://github.com/new
   - Repository name: `lax-shuttle-dashboard` (or your preferred name)
   - Description: "Real-time LAX Shuttle Stops Dashboard"
   - Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)

2. **Connect and push:**
   ```bash
   git remote add origin https://github.com/your-username/lax-shuttle-dashboard.git
   git push -u origin main
   ```

### Option 3: Create New Repository on GitLab

1. **Create a new project on GitLab:**
   - Go to https://gitlab.com/projects/new
   - Project name: `lax-shuttle-dashboard`
   - Visibility: Public or Private
   - **DO NOT** initialize with README

2. **Connect and push:**
   ```bash
   git remote add origin https://gitlab.com/your-username/lax-shuttle-dashboard.git
   git push -u origin main
   ```

## Verify Connection

Check your remote configuration:

```bash
git remote -v
```

You should see:
```
origin  https://github.com/your-username/lax-shuttle-dashboard.git (fetch)
origin  https://github.com/your-username/lax-shuttle-dashboard.git (push)
```

## Common Git Commands

### Daily Workflow

```bash
# Check status
git status

# Add changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to remote
git push

# Pull latest changes
git pull
```

### View Commit History

```bash
git log --oneline
```

### Create a New Branch

```bash
git checkout -b feature/your-feature-name
git push -u origin feature/your-feature-name
```

## Authentication

### HTTPS (Username/Password or Token)

If using HTTPS, you may need to:
- Use a Personal Access Token instead of password (GitHub/GitLab)
- Configure credential helper:
  ```bash
  git config --global credential.helper store
  ```

### SSH (Recommended)

1. **Generate SSH key** (if you don't have one):
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```

2. **Add SSH key to GitHub/GitLab:**
   - Copy your public key: `cat ~/.ssh/id_ed25519.pub`
   - Add to GitHub: Settings → SSH and GPG keys → New SSH key
   - Add to GitLab: Preferences → SSH Keys → Add SSH Key

3. **Use SSH URL:**
   ```bash
   git remote set-url origin git@github.com:your-username/lax-shuttle-dashboard.git
   ```

## Troubleshooting

### Issue: "remote origin already exists"

If you need to change the remote URL:
```bash
git remote set-url origin <new-repository-url>
```

### Issue: "Permission denied"

- Check your SSH keys are set up correctly
- For HTTPS, use a Personal Access Token instead of password
- Verify you have write access to the repository

### Issue: "Updates were rejected"

If someone else has pushed changes:
```bash
git pull --rebase origin main
git push
```

## Next Steps

After connecting to your remote repository:

1. ✅ Share the repository URL with your team
2. ✅ Update `package.json` with the correct repository URL
3. ✅ Team members can clone: `git clone <repository-url>`
4. ✅ Team members can install: `cd lax-shuttle-dashboard && npm install`
5. ✅ Team members can run: `npm run dev`

## Team Collaboration

### For Team Members (First Time Setup)

```bash
# Clone the repository
git clone <repository-url>
cd lax-shuttle-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

### For Team Members (Daily Updates)

```bash
# Pull latest changes
git pull

# Install any new dependencies
npm install

# Start development
npm run dev
```

---

**Need help?** Check the main [README.md](README.md) for more information.

