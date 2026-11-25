# Versions and compatibility

## Current version

The library is at `0.x` (currently `0.1.0`). Minor releases in `0.x` may contain breaking changes; migration notes are included in release notes.

## Versioning

- Patch: bug fixes, copy and style tweaks, no public API changes;
- Minor: new components, props, or capabilities; `0.x` may include breaking changes;
- Major: incompatible API changes after `1.0`.

Component packages and the aggregate package share one version. Update both together to avoid type/runtime mismatches.

## Requirements

- Vue `3.5+`;
- TypeScript `5.7+` (declarations ship with each package);
- Recent two major versions of Chromium and WebKit (Safari 17+ class); other modern browsers are not specifically verified.

## Deprecation

Deprecated props or components are marked in docs and type comments first, with a replacement in the release notes. They are not removed silently within the same version.

## Updates and content fingerprints

Release notes describe each version. A version may be re-published with fixes, so do not rely on the version number alone; use the installed package content fingerprint together with release notes.

## Feedback

Include version, browser, reproduction steps, and a minimal example in [GitHub Issues](https://github.com/UiloOrg/kit/issues).
