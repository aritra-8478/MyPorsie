# Myporsia — AI Agents for Service Businesses

> We build fully working WhatsApp AI agents trained on your business — in 7 days, completely free.

## 🚀 Live Site
Deploy via GitHub Pages (instructions below).

## 📁 Project Structure

```
myporsia/
├── index.html          # Main HTML
├── assets/
│   ├── css/
│   │   └── style.css   # All styles
│   └── js/
│       └── main.js     # Animations, canvas, chat demo
└── README.md
```

## ⚙️ Setup

### 1. Update WhatsApp Number
Open `index.html` and search for `91YOURNUMBER` — replace all instances with your actual WhatsApp number (with country code, no `+`).

Example: if your number is `+91 98765 43210`, replace with `919876543210`

```html
href="https://wa.me/919876543210?text=Hey%2C+..."
```

### 2. Run Locally
Just open `index.html` in your browser — no build step needed.

### 3. Deploy to GitHub Pages

```bash
# 1. Create a new repo on github.com named: myporsia (or your-username.github.io)

# 2. Push this project
git init
git add .
git commit -m "🚀 Initial launch"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/myporsia.git
git push -u origin main

# 3. Go to repo Settings → Pages → Source: main branch → Save
# Your site will be live at: https://YOUR_USERNAME.github.io/myporsia
```

## 🎨 Customisation

| What to change | Where |
|---|---|
| WhatsApp number | `index.html` — search `91YOURNUMBER` |
| Brand colors | `assets/css/style.css` — `:root` variables |
| Hero headline | `index.html` — `.hero-title` section |
| Plan features | `index.html` — `.plan-features` lists |
| Chat demo messages | `assets/js/main.js` — `chatMessages` array |
| Stats (7 days, 24/7, ₹0) | `index.html` — `.hero-stats` section |

## 🛠 Tech Stack
- Pure HTML / CSS / JavaScript — no frameworks, no dependencies
- Google Fonts (Syne + DM Sans)
- Canvas API for 3D particle animation

## 📬 Contact
Built by Myporsia. Reach us on WhatsApp.
