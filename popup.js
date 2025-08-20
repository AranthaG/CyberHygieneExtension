// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    checkHTTPS();
    checkBlacklist();
    checkPasswordWarnings();
});

// Function to check if URL is valid and accessible
function isValidUrl(urlString) {
    try {
        const url = new URL(urlString);
        // Check if it's a restricted chrome:// or extension:// URL
        if (url.protocol === 'chrome:' || 
            url.protocol === 'chrome-extension:' || 
            url.protocol === 'moz-extension:' || 
            url.protocol === 'edge-extension:') {
            return false;
        }
        return true;
    } catch (error) {
        return false;
    }
}

// Function to check HTTPS status
function checkHTTPS() {
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
        let httpsStatusEl = document.getElementById("https-status");
        
        // Check if tabs array exists and has content
        if (!tabs || tabs.length === 0) {
            httpsStatusEl.textContent = "❌ Cannot access current tab";
            httpsStatusEl.className = "status danger";
            return;
        }

        const tabUrl = tabs[0].url;
        
        // Check if URL is valid and accessible
        if (!tabUrl || !isValidUrl(tabUrl)) {
            httpsStatusEl.textContent = "ℹ️ Cannot check browser internal pages";
            httpsStatusEl.className = "status warning";
            return;
        }
        
        try {
            let url = new URL(tabUrl);
            if (url.protocol === "https:") {
                httpsStatusEl.textContent = "✅ Connection is secure (HTTPS)";
                httpsStatusEl.className = "status secure";
            } else if (url.protocol === "http:") {
                httpsStatusEl.textContent = "⚠️ Connection is NOT secure (HTTP only)";
                httpsStatusEl.className = "status danger";
            } else {
                httpsStatusEl.textContent = "ℹ️ Not a web page";
                httpsStatusEl.className = "status warning";
            }
        } catch (error) {
            httpsStatusEl.textContent = "❌ Cannot read URL: " + error.message;
            httpsStatusEl.className = "status danger";
        }
    });
}

// Function to check blacklist status
function checkBlacklist() {
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
        let blacklistStatusEl = document.getElementById("blacklist-status");
        
        if (!tabs || tabs.length === 0) {
            blacklistStatusEl.textContent = "❌ Cannot access current tab";
            blacklistStatusEl.className = "status danger";
            return;
        }

        const tabUrl = tabs[0].url;
        
        // Check if URL is valid and accessible
        if (!tabUrl || !isValidUrl(tabUrl)) {
            blacklistStatusEl.textContent = "ℹ️ Cannot check browser internal pages";
            blacklistStatusEl.className = "status warning";
            return;
        }
        
        try {
            let url = new URL(tabUrl);
            let hostname = url.hostname;
            
            // Simple blacklist check
            const knownBadSites = [
                'malware-test.com',
                'phishing-test.com',
                'suspicious-site.net'
            ];
            
            if (knownBadSites.includes(hostname)) {
                blacklistStatusEl.textContent = "🚨 This site is on a blacklist!";
                blacklistStatusEl.className = "status danger";
            } else {
                blacklistStatusEl.textContent = "✅ Site appears clean";
                blacklistStatusEl.className = "status secure";
            }
        } catch (error) {
            blacklistStatusEl.textContent = "❌ Cannot check blacklist: " + error.message;
            blacklistStatusEl.className = "status danger";
        }
    });
}

// Function to get stored password warnings
function checkPasswordWarnings() {
    chrome.storage.local.get(['passwordWarnings'], function(result) {
        const passwordStatusEl = document.getElementById("password-status");
        
        if (result.passwordWarnings && result.passwordWarnings.length > 0) {
            passwordStatusEl.style.display = "block";
            passwordStatusEl.textContent = `⚠️ ${result.passwordWarnings.length} password security warning(s) detected`;
            passwordStatusEl.className = "status warning";
        }
    });
}
