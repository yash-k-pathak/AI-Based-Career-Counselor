# Contributing to AI Career Counselor

Thank you for your interest in contributing to the AI Career Counselor project! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- Node.js 16+
- Git
- Ollama with Llama 3 model

### Development Setup

1. **Fork and Clone**
   ```bash
   git clone https://github.com/yourusername/ai-career-counselor.git
   cd ai-career-counselor
   ```

2. **Backend Setup**
   ```bash
   cd Backend
   pip install -r requirements.txt
   python main.py
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm start
   ```

## 📋 How to Contribute

### Reporting Issues
- Use the GitHub issue tracker
- Provide detailed reproduction steps
- Include system information and error logs
- Use appropriate labels

### Suggesting Features
- Check existing issues first
- Provide clear use cases and benefits
- Consider implementation complexity
- Engage with the community for feedback

### Code Contributions

#### Pull Request Process
1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Add tests if applicable**
5. **Commit your changes**
   ```bash
   git commit -m "Add amazing feature"
   ```
6. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```
7. **Open a Pull Request**

#### Code Style Guidelines

**Python (Backend)**
- Follow PEP 8 style guide
- Use type hints
- Add docstrings for functions
- Keep functions focused and small

**JavaScript/React (Frontend)**
- Use ESLint configuration
- Follow React best practices
- Use functional components with hooks
- Add PropTypes for component props

**CSS**
- Use mobile-first responsive design
- Follow BEM naming convention
- Use CSS variables for theming
- Add comments for complex styles

## 🧪 Testing

### Backend Testing
```bash
cd Backend
python -m pytest tests/
```

### Frontend Testing
```bash
cd frontend
npm test
```

### Manual Testing
- Test on multiple devices and browsers
- Verify responsive design
- Check accessibility features
- Test voice functionality

## 📝 Documentation

### Code Documentation
- Add inline comments for complex logic
- Update README.md for new features
- Document API changes
- Include usage examples

### Commit Messages
Use conventional commit format:
```
type(scope): description

feat: add voice recognition feature
fix: resolve mobile layout issues
docs: update API documentation
style: improve button styling
refactor: optimize database queries
test: add unit tests for chat endpoints
```

## 🎯 Areas for Contribution

### High Priority
- [ ] Add unit tests
- [ ] Improve error handling
- [ ] Add loading states
- [ ] Optimize performance
- [ ] Add accessibility features

### Medium Priority
- [ ] Add more voice options
- [ ] Improve mobile UX
- [ ] Add export functionality
- [ ] Create admin dashboard
- [ ] Add analytics

### Low Priority
- [ ] Add themes
- [ ] Improve animations
- [ ] Add keyboard shortcuts
- [ ] Create tutorials
- [ ] Add internationalization

## 🤝 Community Guidelines

### Code of Conduct
- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow
- Follow the golden rule

### Communication
- Use clear and concise language
- Provide context for questions
- Be patient with responses
- Use appropriate channels

## 📞 Getting Help

### Resources
- GitHub Discussions for questions
- Issue tracker for bugs
- Pull requests for code review
- Documentation for reference

### Contact
- Create an issue for questions
- Use discussions for general topics
- Tag maintainers for urgent issues

## 🏆 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation
- Community highlights

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT License).

---

Thank you for contributing to AI Career Counselor! 🎉
