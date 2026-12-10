# Contributing to Tamil Language Tools and Assets

Read the [development and release guide](docs/DEVELOPMENT.md) for local setup,
checks, mapping changes, and Changesets. The
[documentation index](docs/README.md) links to the API and encoding guides.

Keep changes focused. Check existing
[issues](https://github.com/senkanthal/Tamil-Language-Tools-and-Assets/issues)
before opening a new one.

## Reporting bugs

Include the mapping name (such as `Bamini`, `Anjal`, or `UniBamini`), exact
input, actual output, and expected output. If possible, include a minimal
example and identify whether the issue affects `applyMapping`, a
`regExpHelper` function, or both.

## Submitting changes

1. Create a branch from `main`.
2. Make your change and add or update tests if behavior changed.
3. Run the relevant checks and add a changeset if the package should be released.
4. Open a pull request with a clear title and describe the change and its test coverage.

## License

By contributing, you agree that your contributions will be licensed under the project license listed in [LICENSE](LICENSE).
