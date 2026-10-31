# Contributing

## Workflow
1. Create a feature branch: `git checkout -b feature/<name>`.
2. Make focused commits with clear messages.
3. Run tests: `npm test`.
4. Push and open a PR.

## Code Style
- Follow existing patterns in `src/lib`.
- Prefer small, composable functions.
- Add tests for new logic.
- No comments unless necessary.

## Testing
- Unit tests live in `tests/` using Node's built-in test runner.
- Run `npm test` before committing.

## Commits
- Use conventional prefixes: feat, fix, test, docs, chore.
