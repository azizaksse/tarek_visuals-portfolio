# Pushing Local Changes to GitHub

The development sandbox used for this project cannot reach external services, so pushes to GitHub must happen from your local machine. Use the steps below once you have pulled the latest changes and verified everything locally.

Even though the sandbox cannot contact GitHub directly, you are absolutely allowed to push the resulting work from your own machine or workstation. The quickest workflow is:

1. Export the branch (or a patch) from the sandbox.
2. Apply those changes inside a local clone of the repository.
3. Push the commits to GitHub from that local environment.

The sections below walk through that process end to end.

## 1. Export the sandbox changes

If you already have the repository cloned locally, you can skip this step and simply cherry-pick the commits after pulling. Otherwise, create a patch file that you can download from the sandbox:

```bash
git status
git diff > latest-work.patch
```

Use the **Download** button in the file browser to grab `latest-work.patch` and move it to your development machine. When you're ready, apply the patch inside a clean local clone:

```bash
git apply latest-work.patch
```

Commit the staged files locally and continue with the normal push flow.

## 2. Configure Git (first-time setup)

```bash
git config user.name "Your Name"
git config user.email "you@example.com"
```

If you have not already authenticated with GitHub on your computer, follow the [official guide for generating a personal access token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token) and add it to your credential manager or use SSH keys.

## 3. Add the remote (first-time setup)

Replace `<username>` and `<repo>` with your GitHub information:

```bash
git remote add origin git@github.com:<username>/<repo>.git
```

If the remote already exists, you can verify it with `git remote -v`.

## 4. Push the branch

After committing your work locally:

```bash
git push -u origin <branch-name>
```

Use `main` if you are pushing straight to the default branch or the feature branch name if you plan to open a pull request on GitHub.

## 5. Open a pull request (optional but recommended)

1. Visit your repository on GitHub.
2. Click **Compare & pull request** next to the branch you just pushed.
3. Review the diff, fill in the title and description, then click **Create pull request**.

Keeping all work in pull requests makes it easier to review and revert changes if needed.
