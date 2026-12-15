# Development

Install Python test dependencies and run `pytest`. In `frontend/`, run `npm ci`, `npm run typecheck`, `npm test`, and `npm run build`. Commit the generated frontend bundle. See [local Home Assistant](local-home-assistant.md) for the shared Docker instance and deployment helpers. The SDD describes the data and WebSocket contracts.

## SonarQube

The SonarQube workflow generates `coverage.xml` with `uv run pytest --cov=custom_components/personal_registry --cov-report=xml` before analysis. `sonar-project.properties` includes the Python backend and TypeScript sources, excludes the generated frontend bundle and branding assets, and waits for the quality gate. The workflow requires the `SONAR_TOKEN` GitHub Actions secret.
