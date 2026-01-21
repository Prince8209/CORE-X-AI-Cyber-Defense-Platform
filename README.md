# CORE-X AI Cyber Defense Platform

Enterprise-grade AI-powered cybersecurity defense platform for threat detection, vulnerability analysis, and comprehensive security operations.

## 🚀 Features

- **AI-Powered Threat Detection**: Malware, phishing, and anomaly detection using advanced ML models
- **Incident Response**: Automated playbook execution and threat containment
- **Compliance Management**: GDPR, SOC 2, ISO 27001, HIPAA, PCI-DSS support
- **Real-time Analytics**: Security dashboards with live threat intelligence
- **Multi-Platform**: Web application + Desktop application (Electron)

## 🏗️ Architecture

- **Frontend**: React 18 + TypeScript + Material-UI
- **Backend**: Node.js microservices + Python FastAPI
- **Databases**: PostgreSQL + MongoDB + Redis
- **AI/ML**: TensorFlow + PyTorch + Scikit-learn
- **Infrastructure**: Docker + Kubernetes + Terraform
- **Cloud**: AWS/Azure/GCP support

## 📋 Prerequisites

- Node.js 20+ LTS
- Python 3.11+
- Docker 24+
- PostgreSQL 16+
- MongoDB 7+
- Redis 7+

## 🛠️ Quick Start

### 1. Clone the repository
```bash
git clone <repository-url>
cd HACKAI
```

### 2. Install dependencies
```bash
# Frontend
cd frontend
npm install

# Backend services
cd ../backend/api-gateway
npm install

cd ../auth-service
npm install

# AI Engine
cd ../../ai-engine/inference
pip install -r requirements.txt
```

### 3. Set up environment variables
```bash
cp .env.example .env
# Edit .env with your configuration
```

### 4. Start with Docker Compose
```bash
docker-compose up -d
```

### 5. Access the application
- Web App: http://localhost:3000
- API Gateway: http://localhost:8080
- API Docs: http://localhost:8080/api/docs

## 📁 Project Structure

```
HACKAI/
├── frontend/          # React web application
├── desktop/           # Electron desktop app
├── backend/           # Microservices
│   ├── api-gateway/
│   ├── auth-service/
│   ├── threat-detection-service/
│   └── ...
├── ai-engine/         # AI/ML models and inference
├── database/          # Database schemas and migrations
├── devops/            # Docker, K8s, Terraform configs
├── docs/              # Documentation
└── tests/             # Test suites
```

## 🔐 Security

This platform is designed for **defensive cybersecurity only**. All features include:
- Comprehensive audit logging
- Role-based access control (RBAC)
- End-to-end encryption
- Compliance controls
- Ethical use enforcement

## 📚 Documentation

- [Product Overview](./docs/product_overview.md)
- [System Architecture](./docs/system_architecture.md)
- [Development Phases](./docs/development_phases.md)
- [API Documentation](http://localhost:8080/api/docs)
- [Deployment Guide](./docs/deployment.md)

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run specific test suites
npm run test:unit
npm run test:integration
npm run test:e2e
```

## 🚢 Deployment

See [Deployment Guide](./docs/deployment.md) for detailed instructions on:
- Docker deployment
- Kubernetes deployment
- Cloud deployment (AWS/Azure/GCP)
- Production configuration

## 📊 Development Phases

- **Phase 1** (Months 1-2): Foundation & Infrastructure ✅ IN PROGRESS
- **Phase 2** (Months 3-4): Core Security Features
- **Phase 3** (Months 5-6): AI/ML Integration
- **Phase 4** (Months 7-8): Advanced Features
- **Phase 5** (Months 9-10): Enterprise Features
- **Phase 6** (Months 11-12): Production Launch

## 🤝 Contributing

Please read [CONTRIBUTING.md](./CONTRIBUTING.md) for details on our code of conduct and development process.

## 📄 License

This project is licensed under the MIT License - see [LICENSE](./LICENSE) file for details.

## ⚖️ Legal & Ethics

CORE-X is designed exclusively for:
- ✅ Defensive cybersecurity operations
- ✅ Authorized vulnerability assessments
- ✅ Compliance and risk management
- ✅ Security awareness and training

**Prohibited Uses:**
- ❌ Unauthorized system access
- ❌ Malware creation or distribution
- ❌ Any illegal activities

## 📞 Support

- Documentation: [docs/](./docs/)
- Issues: GitHub Issues
- Email: support@core-x.io

## 🙏 Acknowledgments

Built with modern enterprise technologies and best practices for cybersecurity defense.

---

**Version**: 1.0.0-alpha  
**Status**: Phase 1 Development  
**Last Updated**: 2026-01-21
