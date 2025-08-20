// Simple test content script
console.log("🛡️ Cyber Hygiene Extension: Content script loaded on", window.location.href);

// Test if we can detect password fields
function findPasswordFields() {
    const passwordFields = document.querySelectorAll('input[type="password"]');
    console.log("🔍 Found", passwordFields.length, "password fields");
    return passwordFields;
}

// Function to analyze password strength
function analyzePasswordStrength(password) {
    let score = 0;
    let feedback = [];
    let strength = "Very Weak";
    let color = "#ff4444";

    // Length check
    if (password.length >= 8) {
        score += 1;
    } else {
        feedback.push("Use at least 8 characters");
    }

    if (password.length >= 12) {
        score += 1;
    }

    // Character variety checks
    if (/[a-z]/.test(password)) {
        score += 1;
    } else {
        feedback.push("Add lowercase letters");
    }

    if (/[A-Z]/.test(password)) {
        score += 1;
    } else {
        feedback.push("Add uppercase letters");
    }

    if (/[0-9]/.test(password)) {
        score += 1;
    } else {
        feedback.push("Add numbers");
    }

    if (/[^a-zA-Z0-9]/.test(password)) {
        score += 1;
    } else {
        feedback.push("Add special characters (!@#$%^&*)");
    }

    // Common patterns check
    const commonPatterns = [
        /123/g, /abc/g, /qwerty/g, /password/gi, /admin/gi,
        /letmein/gi, /welcome/gi, /monkey/gi, /dragon/gi
    ];

    let hasCommonPattern = false;
    commonPatterns.forEach(pattern => {
        if (pattern.test(password)) {
            hasCommonPattern = true;
            feedback.push("Avoid common patterns and words");
        }
    });

    if (hasCommonPattern) {
        score -= 1;
    }

    // Determine strength and color
    if (score >= 5) {
        strength = "Strong";
        color = "#28a745";
    } else if (score >= 4) {
        strength = "Good";
        color = "#ffc107";
    } else if (score >= 2) {
        strength = "Weak";
        color = "#fd7e14";
    } else {
        strength = "Very Weak";
        color = "#dc3545";
    }

    return {
        score: score,
        strength: strength,
        color: color,
        feedback: feedback,
        isStrong: score >= 4
    };
}

// Function to check if password is commonly breached
function isCommonPassword(password) {
    const commonPasswords = [
        "password", "123456", "123456789", "12345678", "12345",
        "password123", "admin", "qwerty", "abc123", "letmein",
        "welcome", "monkey", "1234567890", "password1", "123123",
        "qwerty123", "admin123", "Password1", "welcome123"
    ];
    
    return commonPasswords.some(common => 
        password.toLowerCase().includes(common.toLowerCase())
    );
}

// Test password monitoring
function monitorPasswords() {
    document.addEventListener('input', function(e) {
        if (e.target.type === 'password') {
            console.log("⌨️ Password input detected! Length:", e.target.value.length);
            
            const password = e.target.value;
            
            // Show enhanced warning for passwords longer than 0 characters
            if (password.length > 0) {
                // Debounce the analysis
                clearTimeout(e.target._passwordTimeout);
                e.target._passwordTimeout = setTimeout(() => {
                    const analysis = analyzePasswordStrength(password);
                    showTestWarning(analysis, password);
                }, 500);
            } else {
                // Clear warning when password field is empty
                const existingWarning = document.getElementById('cyber-hygiene-warning');
                if (existingWarning) {
                    existingWarning.remove();
                }
            }
        }
    });
}

// Enhanced warning function
function showTestWarning(analysis, password) {
    let message = "";
    let details = "";
    
    // If analysis is provided (object), use strength analysis
    if (typeof analysis === 'object') {
        console.log("🔍 Password Analysis:", analysis);
        
        message = `🔒 Password Strength: ${analysis.strength}`;
        
        // Add specific feedback
        if (!analysis.isStrong) {
            details = "\n• " + analysis.feedback.join("\n• ");
        }
        
        // Check for common passwords
        if (isCommonPassword(password)) {
            message = "🚨 This is a commonly used password!";
            details = "\n• Use a unique, unpredictable password";
            analysis.color = "#dc3545";
        }
        
        // Special warning for very short passwords
        if (password.length < 6) {
            message = "⚠️ Password too short!";
            details = "\n• Use at least 8 characters for basic security";
            analysis.color = "#dc3545";
        }
        
    } else {
        // Fallback for simple string messages
        message = analysis;
        analysis = { color: "#ff6b6b" };
    }
    
    console.log("⚠️ Showing warning:", message);
    
    // Remove any existing warnings
    const existingWarning = document.getElementById('cyber-hygiene-warning');
    if (existingWarning) {
        existingWarning.remove();
    }
    
    // Create new warning
    const warning = document.createElement('div');
    warning.id = 'cyber-hygiene-warning';
    warning.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${analysis.color};
        color: white;
        padding: 15px;
        border-radius: 8px;
        z-index: 999999;
        font-family: Arial, sans-serif;
        font-size: 14px;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        border: 2px solid ${analysis.color};
        white-space: pre-line;
        line-height: 1.4;
    `;
    warning.textContent = message + details;
    
    // Add to page
    document.body.appendChild(warning);
    
    // Auto-remove after 8 seconds
    setTimeout(() => {
        if (warning.parentNode) {
            warning.remove();
        }
    }, 8000);
    
    // Store warning info
    try {
        chrome.runtime.sendMessage({
            action: 'storeWarning',
            site: window.location.hostname,
            message: typeof analysis === 'object' ? `Password strength: ${analysis.strength}` : message,
            timestamp: Date.now()
        });
    } catch (error) {
        console.log("Could not store warning:", error);
    }
}

// Run when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        console.log("📄 DOM loaded, starting password monitoring");
        findPasswordFields();
        monitorPasswords();
    });
} else {
    console.log("📄 DOM already loaded, starting password monitoring");
    findPasswordFields();
    monitorPasswords();
}

// Also monitor for dynamically added password fields
const observer = new MutationObserver(function(mutations) {
    findPasswordFields();
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});

console.log("✅ Content script setup complete");
