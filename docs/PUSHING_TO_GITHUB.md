# Pushing Local Changes to GitHub

The development sandbox used for this project cannot reach external services, so pushes to GitHub must happen from your local machine. Use the steps below once you have pulled the latest changes and verified everything locally.

## 1. Configure Git (first-time setup)

```bash
git config user.name "Your Name"
git config user.email "you@example.com"
```

If you have not already authenticated with GitHub on your computer, follow the [official guide for generating a personal access token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token) and add it to your credential manager or use SSH keys.

## 2. Add the remote (first-time setup)

Replace `<username>` and `<repo>` with your GitHub information:

```bash
git remote add origin git@github.com:<username>/<repo>.git
```

If the remote already exists, you can verify it with `git remote -v`.

## 3. Push the branch

After committing your work locally:

```bash
git push -u origin <branch-name>
```

Use `main` if you are pushing straight to the default branch or the feature branch name if you plan to open a pull request on GitHub.

## 4. Open a pull request (optional but recommended)

1. Visit your repository on GitHub.
2. Click **Compare & pull request** next to the branch you just pushed.
3. Review the diff, fill in the title and description, then click **Create pull request**.

Keeping all work in pull requests makes it easier to review and revert changes if needed.
