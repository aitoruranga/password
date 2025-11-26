const passwordDisplay = document.getElementById('passwordDisplay');
const copyBtn = document.getElementById('copyBtn');
const lengthSlider = document.getElementById('lengthSlider');
const lengthValue = document.getElementById('lengthValue');
const includeUppercase = document.getElementById('includeUppercase');
const includeDigits = document.getElementById('includeDigits');
const includeSymbols = document.getElementById('includeSymbols');
const generateBtn = document.getElementById('generateBtn');
const toast = document.getElementById('toast');

const CHAR_SETS = {
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    digits: '0123456789',
    symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-='
};

// Update length display
lengthSlider.addEventListener('input', (e) => {
    lengthValue.textContent = e.target.value;
    generatePassword(); // Optional: regenerate as you slide
});

// Generate password
function generatePassword() {
    let chars = CHAR_SETS.lowercase; // Always include lowercase
    if (includeUppercase.checked) chars += CHAR_SETS.uppercase;
    if (includeDigits.checked) chars += CHAR_SETS.digits;
    if (includeSymbols.checked) chars += CHAR_SETS.symbols;

    let password = '';
    const length = parseInt(lengthSlider.value);

    // Ensure at least one character from each selected set is included
    let mandatoryChars = '';
    if (includeUppercase.checked) mandatoryChars += getRandomChar(CHAR_SETS.uppercase);
    if (includeDigits.checked) mandatoryChars += getRandomChar(CHAR_SETS.digits);
    if (includeSymbols.checked) mandatoryChars += getRandomChar(CHAR_SETS.symbols);
    
    // Fill the rest
    for (let i = mandatoryChars.length; i < length; i++) {
        password += getRandomChar(chars);
    }

    // Mix mandatory characters into the password
    password = mandatoryChars + password;
    
    // Shuffle the password to randomize mandatory characters position
    password = password.split('').sort(() => 0.5 - Math.random()).join('');

    // If length is less than mandatory chars (edge case), trim it
    if (password.length > length) {
        password = password.slice(0, length);
    }

    passwordDisplay.value = password;
    
    // Auto-copy to clipboard
    copyToClipboard(false);
}

function getRandomChar(str) {
    return str.charAt(Math.floor(Math.random() * str.length));
}

// Copy to clipboard
async function copyToClipboard(showToast = true) {
    if (!passwordDisplay.value) return;

    try {
        await navigator.clipboard.writeText(passwordDisplay.value);
        if (showToast) showToastNotification();
    } catch (err) {
        console.error('Failed to copy: ', err);
        // Fallback for older browsers
        passwordDisplay.select();
        document.execCommand('copy');
        if (showToast) showToastNotification();
    }
}

function showToastNotification() {
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// Event Listeners
generateBtn.addEventListener('click', () => {
    generatePassword();
    showToastNotification(); // Explicitly show toast on button click
});

copyBtn.addEventListener('click', () => {
    copyToClipboard(true);
});

// Settings change listeners
[includeUppercase, includeDigits, includeSymbols].forEach(el => {
    el.addEventListener('change', generatePassword);
});

// Initial generation
generatePassword();
