# Telugu Kiran Kumar - Portfolio

## Setup Instructions

### 1. Install dependencies
```bash
npm install
```

### 2. Run locally (development)
```bash
npm run dev
```
Visit: http://localhost:5173

### 3. Add your photo
- Place your photo file named `IMG-20250508-WA0000.jpg` inside the `public/` folder
- If you want a different filename, update line 199 in `src/App.jsx`

### 4. Update your real links in App.jsx
- Line 304: Replace `telugukiran@example.com` with your real email
- Line 316: Replace `YOUR_USERNAME` with your GitHub username
- Line 319: Replace `YOUR_PROFILE` with your LinkedIn profile URL
- Lines 36-44: Replace project GitHub links

### 5. Build for production (deploy to EC2)
```bash
npm run build
```
This creates a `dist/` folder — upload this to EC2's `/var/www/html/`
