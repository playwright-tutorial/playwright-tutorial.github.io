# Git Fundamentals

> Phase 5 — GitHub Copilot, CI/CD & DevOps

Git is version control — it tracks every change to your code. It is essential for every software job. GitHub hosts your code online and enables team collaboration.

```bash
# One-time setup
git config --global user.name "Your Name"
git config --global user.email "you@email.com"

# Start a project
git init # initialize repo
git clone <url> # copy existing repo

# Daily workflow
git status # see what changed
git add . # stage all changes
git add tests/login.spec.ts # stage one file
git commit -m "add login test" # save snapshot
git push origin main # upload to GitHub
git pull # download latest changes

# Branching (work without affecting main)
git checkout -b feature/login-tests # create & switch
git checkout main # go back to main
git merge feature/login-tests # merge your work

# See history
git log --oneline
```
