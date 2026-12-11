# DJ

Professional DJ software, built by AI agents inside a set of automatic guardrails.

- **What is being built:** [docs/feature-map.md](docs/feature-map.md)
- **How to run the project as its owner:** [docs/how-to-run-the-factory.md](docs/how-to-run-the-factory.md)
- **Why it is built this way:** [docs/decisions](docs/decisions)

## For developers and agents

```bash
npm ci --prefix ui
```

```bash
./check
```

`./check` runs every rule the project enforces. Nothing merges unless it passes.
