# Contributing to CORE-X

Thank you for your interest in contributing to CORE-X AI Cyber Defense Platform!

## Code of Conduct

This project adheres to ethical cybersecurity practices. All contributions must:
- Support defensive security only
- Comply with applicable laws and regulations
- Respect user privacy and data protection
- Follow responsible disclosure practices

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/CORE-X-AI-Cyber-Defense-Platform.git`
3. Create a feature branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test thoroughly
6. Commit with clear messages
7. Push to your fork
8. Create a Pull Request

## Development Workflow

### Branch Naming
- `feature/` - New features
- `bugfix/` - Bug fixes
- `hotfix/` - Urgent production fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring

### Commit Messages
Follow conventional commits:
```
type(scope): subject

body (optional)

footer (optional)
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

Example:
```
feat(auth): add multi-factor authentication

Implemented TOTP-based MFA using speakeasy library.
Users can now enable MFA from their profile settings.

Closes #123
```

## Coding Standards

### JavaScript/Node.js
- Use ES6+ features
- Follow Airbnb style guide
- Use async/await over callbacks
- Add JSDoc comments for functions
- Maximum line length: 100 characters

### TypeScript/React
- Use functional components with hooks
- Prop types or TypeScript interfaces
- Component files: PascalCase
- Utility files: camelCase

### Python
- Follow PEP 8
- Use type hints
- Docstrings for all functions
- Maximum line length: 88 characters (Black formatter)

## Testing

- Write unit tests for all new features
- Maintain >80% code coverage
- Run tests before committing: `npm test`
- Add integration tests for API endpoints

## Pull Request Process

1. Update documentation if needed
2. Add tests for new functionality
3. Ensure all tests pass
4. Update CHANGELOG.md
5. Request review from maintainers
6. Address review feedback
7. Squash commits if requested

## Security

- Never commit secrets or credentials
- Use environment variables for configuration
- Follow OWASP security guidelines
- Report security vulnerabilities privately to security@core-x.io

## Questions?

- Open a GitHub Discussion
- Join our community chat
- Email: dev@core-x.io

Thank you for contributing! 🚀
