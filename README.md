# LAN Voice Call - Separated Frontend/Backend

## Project Structure

```
lan-voice-call/
├── backend/           # Node.js server with Socket.IO signaling
│   ├── server.js      # HTTPS server with WebRTC signaling
│   ├── package.json   # Backend dependencies
│   ├── certs/         # SSL certificates
│   ├── generate-cert.js # Certificate generator
│   └── node_modules/  # Backend dependencies
├── frontend/          # Static web client
│   └── public/        # HTML, CSS, JS files
├── package.json       # Root project configuration
├── README.md          # This file
├── HTTPS_SETUP.md     # Setup instructions
└── PROJECT_DOCUMENTATION.md # Complete project docs
```

## Quick Start

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. Generate SSL Certificates
```bash
npm run setup
```

### 3. Start the Server
```bash
npm start
```

### 4. Access the Application
- **Your PC**: `https://localhost:3000`
- **Other LAN devices**: `https://[your-ip]:3000`

## Development

### Backend Development
```bash
cd backend
npm install
npm start
```

### Frontend Development
The frontend is static HTML/CSS/JS, so no build process is needed. Just edit files in `frontend/public/` and refresh your browser.

### Adding Frontend Dependencies
If you need to add build tools or frontend dependencies later:
```bash
cd frontend
npm init -y
npm install [your-packages]
```

## Available Scripts

- `npm run setup` - Generate SSL certificates
- `npm start` - Start the server
- `npm run install-all` - Install all dependencies
- `npm run install-backend` - Install backend dependencies only
- `npm run install-frontend` - Install frontend dependencies only

## Architecture

- **Backend**: Node.js + Express + Socket.IO for signaling
- **Frontend**: Vanilla HTML/CSS/JS with WebRTC
- **Communication**: HTTPS signaling, WebRTC P2P audio
- **Security**: Self-signed certificates for LAN use

## Deployment

The separated structure makes it easier to:
- Deploy backend and frontend separately
- Use different hosting services
- Scale components independently
- Maintain clean separation of concerns

## Troubleshooting

If the server can't find frontend files:
1. Check that `frontend/public/` exists
2. Verify the path in `backend/server.js`
3. Make sure you're running from the project root

For certificate issues:
1. Run `npm run setup` to regenerate certificates
2. Include your current LAN IP in the certificate generation

## Contributing

- Backend changes: Modify files in `backend/`
- Frontend changes: Modify files in `frontend/public/`
- Always test both parts together before committing