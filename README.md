# 🔐 Cyber Hygiene Checker - Chrome Extension  

## 🌐 Overview  
Cyber Hygiene Checker is a lightweight Chrome extension designed to boost your online safety. It provides real-time feedback about the websites you visit and the passwords you use, helping you stay protected from phishing, weak credentials, and insecure connections.  

With simple visual cues and alerts, the extension ensures that you always know whether you’re browsing securely.  

---

## ✨ Features  
- ✅ **HTTPS Check** – Instantly see whether the active website uses a secure connection (HTTPS).  
- 🚨 **Blacklist Protection** – Warns you when you visit a known malicious or phishing site.  
- 🔑 **Password Security**  
  - Detects weak passwords (short, common, or predictable).  
  - Checks against the **HaveIBeenPwned** database for compromised credentials.  
  - Real-time password strength feedback while typing.  
- 🖥️ **Popup Dashboard** – Clear, simple UI summarizing your current security status.  

---

## 📥 Installation  
1. Download or clone this repository.  
2. Open Chrome and go to `chrome://extensions/`.  
3. Enable **Developer mode** (top-right toggle).  
4. Click **Load unpacked** and select the project folder.  
5. The extension icon will now appear in your toolbar.  

---

## 🚀 Usage  
- Click the extension icon to check **connection security** and **blacklist status** of the current site.  
- Type a password into any login form to get **real-time password strength feedback**.  
- Warnings appear directly on the page and in the extension popup.  

---

## 📂 Project Structure  
```
/cyber-hygiene-extension
├── manifest.json        # Extension configuration (Manifest V3)
├── popup.html           # Popup UI
├── popup.js             # Popup logic
├── background.js        # Service worker for API checks & storage
├── content.js           # Monitors password fields on webpages
├── icons/               # Extension icons (16, 48, 128 px)
└── README.md            # Project documentation
```

---

## 🔍 How It Works  
- **popup.js** → Checks HTTPS and blacklist status for the active tab.  
- **content.js** → Injected into webpages to analyze password strength.  
- **background.js** → Handles API calls to HaveIBeenPwned (HIBP) using secure k-anonymity hashing.  
- **Icons & Popup UI** → Provide clear security status at a glance.  

---

## 🛡️ Password Strength Analysis  
Passwords are rated based on:  
- **Length** (8+ characters recommended).  
- **Character variety** (uppercase, lowercase, numbers, special characters).  
- **Common patterns** (avoids common weak passwords).  
- **Breach checks** (cross-referenced with HIBP).  

### Strength Levels  
- 🔴 **Weak** – Too short / common (e.g., `123456`, `password123`).  
- 🟡 **Good** – Meets most rules, but improvable.  
- 🟢 **Strong** – Long, complex, unique password.  

---

## 🧪 Testing  
**Passwords:**  
- Weak → `123456`, `qwerty`, `password123`  
- Good → `HelloWorld123`, `MyPassword1`  
- Strong → `C0mplex!P@ssw0rd2024`  

**HTTPS Status:**  
- Secure → `https://google.com`  
- Not Secure → `http://neverssl.com`  

---

## ⚙️ Dependencies  
- Google Chrome (Manifest V3 support).  
- Internet connection (required for HIBP checks).  

---

## 🛠️ Development & Debugging  
- Use **Chrome DevTools** → inspect popup & content script consoles.  
- Reload the extension via `chrome://extensions/` after code changes.  
- Check **background service worker logs** for API/connection issues.  

---

## 🔒 Privacy & Security  
- Passwords **never leave your device in plain text**.  
- SHA-1 hashing with **k-anonymity** → only the first 5 chars of the hash are sent to HIBP.  
- Local storage only keeps **non-sensitive metadata** (warnings, site checks).  

---

## ⚠️ Known Limitations  
- Password checks don’t work on `chrome://` internal pages.  
- Requires internet access for breach database queries.  
- Current version uses demo blacklist → production should integrate APIs like Google Safe Browsing / VirusTotal.  

---

## 📌 Roadmap / Future Enhancements  
- 🔗 Integration with real-time blacklist APIs.  
- 🌍 Multi-language support.  
- 🔑 Built-in password generator.  
- 📊 Exportable security reports.  
- ⚙️ User preferences & custom rules.  

---

## 🤝 Contributing  
Contributions are welcome!  
1. Fork the repo.  
2. Create a feature branch.  
3. Make your changes & test.  
4. Submit a PR.  

---

## 📜 License  
This project is licensed under the **MIT License**.  

---

## 📝 Changelog  
### v1.0 (Initial Release)  
- HTTPS check  
- Basic blacklist detection  
- Password strength analysis  
- Real-time warnings  

---

## 📧 Contact  
For suggestions, issues, or contributions, please open an **issue** in the repository or contact:  
📩 **aranthashreya@gmail.com**  

---

## ⚖️ Disclaimer  
This extension is for **educational & awareness purposes only**.  
It should complement, not replace, comprehensive cybersecurity practices.  
