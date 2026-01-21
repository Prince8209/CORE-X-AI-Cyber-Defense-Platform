# Security Policy

## Reporting a Vulnerability

We take security seriously. If you discover a security vulnerability, please report it responsibly.

### How to Report

**DO NOT** create a public GitHub issue for security vulnerabilities.

Instead, please email: **security@core-x.io**

Include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

### Response Timeline

- **Initial Response**: Within 24 hours
- **Status Update**: Within 72 hours
- **Fix Timeline**: Depends on severity
  - Critical: 7 days
  - High: 14 days
  - Medium: 30 days
  - Low: 60 days

### Disclosure Policy

- We follow responsible disclosure practices
- We will credit researchers (unless anonymity is requested)
- We will coordinate disclosure timing with the reporter

## Security Best Practices

### For Developers

1. **Never commit secrets**
   - Use `.env` files (not committed)
   - Use environment variables
   - Use secret management tools

2. **Input Validation**
   - Validate all user input
   - Sanitize data before database queries
   - Use parameterized queries

3. **Authentication**
   - Use strong password hashing (bcrypt)
   - Implement rate limiting
   - Enable MFA for sensitive accounts

4. **Dependencies**
   - Keep dependencies updated
   - Run `npm audit` regularly
   - Use Snyk or similar tools

### For Users

1. **Strong Passwords**
   - Minimum 12 characters
   - Mix of uppercase, lowercase, numbers, symbols
   - Use a password manager

2. **Enable MFA**
   - Enable multi-factor authentication
   - Use authenticator apps (not SMS)

3. **Keep Updated**
   - Install security updates promptly
   - Monitor security advisories

4. **Access Control**
   - Follow principle of least privilege
   - Review user permissions regularly
   - Revoke access when no longer needed

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Security Features

- JWT-based authentication
- Multi-factor authentication (TOTP)
- Role-based access control (RBAC)
- Session management with Redis
- Rate limiting
- Audit logging
- Encryption at rest and in transit
- Input validation and sanitization
- SQL injection prevention
- XSS protection
- CSRF protection

## Compliance

CORE-X is designed to support compliance with:
- GDPR (General Data Protection Regulation)
- SOC 2 (Service Organization Control 2)
- ISO 27001 (Information Security Management)
- HIPAA (Health Insurance Portability and Accountability Act)
- PCI-DSS (Payment Card Industry Data Security Standard)

## Security Audits

- Regular security code reviews
- Automated vulnerability scanning
- Penetration testing (annually)
- Third-party security audits

## Contact

For security-related questions: security@core-x.io
