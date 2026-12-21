# Agent guide: trackIT Systems brand

This repo is the single source of truth for how trackIT Systems looks ([DESIGN.md](DESIGN.md)) and writes ([VOICE.md](VOICE.md), [glossary/terms.yml](glossary/terms.yml)). Other repos consume it; they never redefine colors, fonts or terms.

- **Before changing a rule**, read the related records in [docs/adr/](docs/adr/). A change that reverses or extends a recorded decision needs a new ADR (copy [0000-template.md](docs/adr/0000-template.md)) that supersedes the old one.
- **Writing any text** in this repo, including docs and commit messages: follow [VOICE.md](VOICE.md).
- **Adding a term**: one entry per concept in [glossary/terms.yml](glossary/terms.yml), with both languages.
- **Adding voice examples**: real texts only, in [examples/voice/](examples/voice/), with source and a note on why they are good or bad.
- **Assets**: fonts only with a license that allows web embedding; note the license next to the files.

## Pushing and releasing

Editors work in a folder that holds this repo as `brand/` next to the website repo `web/`, with Claude on their own computer, and push to `main` directly ([ADR-0013](docs/adr/0013-editors-push-to-main.md)).

1. Before editing: `git switch main && git pull --rebase`; `npm install` if `package-lock.json` changed.
2. After editing: `npm run build` and `npm run check` must pass. To show the change, serve the repo root (`python3 -m http.server 8000`) and give the editor `http://localhost:8000/preview/`.
3. Summarize the change and ask whether to push. A push to `main` also publishes the public preview on GitHub Pages; never push without the editor's yes in this conversation.
4. Commit in the style of `git log`: English, imperative subject under 72 characters, a body that says what and why, `Co-Authored-By:` for Claude. Push with `git push origin main`; if rejected, `git pull --rebase`, build and check again, push. Never force-push.
5. If the change should reach the websites now, release it as described in [README.md](README.md): raise `version` in `package.json` by the rules there, commit "Prepare release X.Y.Z", push, then `git tag vX.Y.Z && git push origin vX.Y.Z`. Check that the release workflow succeeded (`gh run list --workflow=release.yml --limit 1`), then update the version in `../web/` as described in that repo's `AGENTS.md`.

Changes someone else should look at first (a new color, a logo change, a rule that changes many texts) go through a pull request instead.

Status: early. Most files are skeletons; fill them from the existing design and real texts, not from invention.

Open points are [GitHub issues](https://github.com/trackIT-Systems/brand/issues) in this repo. Tasks between people (asking someone, scheduling a review) go to Plane, project Backoffice. Do not leave open points as comments: where a file has to mark an open spot, write `TODO(#12): …` with the issue number; `npm run check` fails on any `TODO` without one. Close an issue with the commit that does the work (`Closes #12` in the body).
