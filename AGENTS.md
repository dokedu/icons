# Dokedu Icons

Dokedu's icon set: line icons on a 16px grid, drawn in code (`src/`), generated into Vue, React, Nuxt and SVG.
See `README.md` for how it's used and released, and `src/rules.md` for how icons are drawn.

- `mise run icon` regenerates `vue/`, `react/`, `nuxt/components/`, `svg/` and `data/`. Never edit those by hand.
- `mise run icon:check` must stay at 0 errors.
- Versions stay on 0.x: a renamed or removed icon bumps the minor, everything else the patch.

## Commits

- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org): `type(scope): summary`.
- Types: `feat`, `fix`, `refactor`, `perf`, `style`, `docs`, `test`, `build`, `ci`, `chore`, `revert`.
- The scope is the icon, the topic file in `src/` or the area: `feat(info-mark): add icon`,
  `fix(arrows): center arrow-up-right`, `refactor(engine): share badge offsets`, `build(react): ...`.
- Summary in the imperative, lowercase, no period, under 72 characters. A body only when the why isn't obvious.
- Breaking changes (a renamed or removed icon) get a `!` (`feat(files)!: rename file-new to file-plus`) and bump the
  minor version.
- One logical change per commit.
- PRs are squash-merged, so the PR title becomes the commit on `main`: write it the same way.
