// Background script for handling API requests and storage

// Function to hash password using SHA-1
async function sha1(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-1', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex.toUpperCase();
}

// Function to check password against HaveIBeenPwned API
async function checkPasswordPwned(password) {
    try {
        const hash = await sha1(password);
        const prefix = hash.substring(0, 5);
        const suffix = hash.substring(5);
        
        const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
        const data = await response.text();
        
        const lines = data.split('\n');
        for (let line of lines) {
            const [hashSuffix, count] = line.split(':');
            if (hashSuffix === suffix) {
                return parseInt(count);
            }
        }
        return 0;
    } catch (error) {
        console.error('Error checking password:', error);
        return 0;
    }
}

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'checkPassword') {
        checkPasswordPwned(request.password).then(count => {
            sendResponse({ pwned: count > 0, count: count });
        });
        return true; // Keep message channel open for async response
    }
    
    if (request.action === 'storeWarning') {
        chrome.storage.local.get(['passwordWarnings'], function(result) {
            let warnings = result.passwordWarnings || [];
            warnings.push({
                site: request.site,
                message: request.message,
                timestamp: Date.now()
            });
            chrome.storage.local.set({ passwordWarnings: warnings });
        });
    }
});

// Clear old warnings periodically
chrome.storage.local.get(['passwordWarnings'], function(result) {
    if (result.passwordWarnings) {
        const oneDay = 24 * 60 * 60 * 1000;
        const filtered = result.passwordWarnings.filter(
            warning => Date.now() - warning.timestamp < oneDay
        );
        chrome.storage.local.set({ passwordWarnings: filtered });
    }
});
