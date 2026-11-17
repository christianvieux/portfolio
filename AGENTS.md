# Portfolio development

- Inspect the relevant components, content, and callers before changing behavior. Use targeted searches and bounded reads.
- Keep changes focused. Reuse the existing JavaScript, Next.js, and Tailwind patterns, and keep each piece of portfolio content in one source module.
- Keep career and project claims grounded in the portfolio's existing content or the project's source. Check public links and media before changing them.
- Start with the smallest useful check, then run `npm run lint`, `npm run build`, and `git diff --check`. Verify affected browser behavior when available.
- Preserve unrelated work and avoid destructive Git commands. Summarize the changes, the checks actually run, and any limits.
