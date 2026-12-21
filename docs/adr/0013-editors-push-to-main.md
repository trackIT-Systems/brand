# 0013. Editors push to main and release

- Status: Accepted
- Date: 2026-12-15
- Deciders: Jonas Höchst

## Context

Until now every change went through a pull request that the brand owner approved, and a brand change reached the websites only through a reviewed pull request ([ADR-0010](0010-releases-on-github.md)).

The website editors are colleagues from management and the back office. While they edit the website with Claude ([web ADR-0014](https://github.com/trackIT-Systems/web/blob/main/docs/adr/0014-editors-push-to-main.md)), they often notice what belongs in the brand: a voice rule, a term, an example text. A review round for each of these slows both repos down.

## Decision

- Editors with write access may push to `main` directly; who that is, is set by write access and the branch rules on GitHub, not in this record. `main` stays protected against force pushes and deletion.
- Before a push, `npm run build` and `npm run check` pass locally, and the editor has seen the change and said to push. A push to `main` also publishes the public preview on GitHub Pages.
- Editors may release a new version themselves, following the steps in the [README](../../README.md), so the change reaches the websites.
- The rules for content stay: a change that reverses or extends a recorded decision needs a new ADR; voice examples are real texts with source; every term has both languages.
- Pull requests remain for changes someone else should look at first, such as a new color, a logo change or a rule that changes many texts.

This changes the review rule in [ADR-0010](0010-releases-on-github.md); the rest of that record stands.

## Consequences

- Voice and terms can be fixed in minutes and reach the websites with the next release.
- Nobody reviews a change before it is public. The record of why stays in commit messages and ADRs.
- Two editors may push at the same time; Claude pulls before it starts and rebases before it pushes, and never force-pushes.
