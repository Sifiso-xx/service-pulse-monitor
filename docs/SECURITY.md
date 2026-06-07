# Security Notes

## Security Goals

- Protect credentials and secrets.
- Validate all user input.
- Apply authorization checks before returning private data.
- Avoid leaking internal errors.
- Keep logs useful without exposing sensitive data.

## Project-Specific Considerations

Validate monitored URLs, prevent internal network scanning in production, rate-limit check creation, and protect admin endpoints.

## Checklist

- [ ] Environment variables are not committed
- [ ] Authentication routes are rate-limited
- [ ] Passwords or tokens are never logged
- [ ] User ownership checks are implemented
- [ ] CI runs tests on pull requests
- [ ] Dependencies are reviewed before deployment
