-- Insert additional test users for development

-- SOC Manager (password: Manager@123)
INSERT INTO users (email, password_hash, first_name, last_name, is_verified)
VALUES (
    'manager@core-x.io',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIpKk1QKJm',
    'John',
    'Manager',
    true
);

INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id
FROM users u, roles r
WHERE u.email = 'manager@core-x.io' AND r.name = 'soc_manager';

-- Security Analyst (password: Analyst@123)
INSERT INTO users (email, password_hash, first_name, last_name, is_verified)
VALUES (
    'analyst@core-x.io',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIpKk1QKJm',
    'Jane',
    'Analyst',
    true
);

INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id
FROM users u, roles r
WHERE u.email = 'analyst@core-x.io' AND r.name = 'analyst';

-- Auditor (password: Auditor@123)
INSERT INTO users (email, password_hash, first_name, last_name, is_verified)
VALUES (
    'auditor@core-x.io',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIpKk1QKJm',
    'Bob',
    'Auditor',
    true
);

INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id
FROM users u, roles r
WHERE u.email = 'auditor@core-x.io' AND r.name = 'auditor';

-- Viewer (password: Viewer@123)
INSERT INTO users (email, password_hash, first_name, last_name, is_verified)
VALUES (
    'viewer@core-x.io',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIpKk1QKJm',
    'Alice',
    'Viewer',
    true
);

INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id
FROM users u, roles r
WHERE u.email = 'viewer@core-x.io' AND r.name = 'viewer';
