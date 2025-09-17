const form = document.querySelector('[data-form]');
const pwdLengthDisplay = document.querySelector('[data-pwd = Character-length]');
const generatedPwdInput = document.querySelector('[type="text"]');
const copyIcon = document.querySelector('[data-copy-icon]');
const generatedPassword = document.querySelector('[data-generated-password]');
const copiedMessage = document.querySelector('[data-copied-msg]');
const slider = document.querySelector("[type=range]")
const inputError = document.querySelector('[data-input-error]');
const sliderError = document.querySelector('[data-slider-error]');
const strengthBars = document.querySelectorAll('[data-bar]')
const pwdStrengthDisplay = document.querySelector('[data-pwd-strength-display]')

window.addEventListener('load', () => {
    slider.value = 10;
    pwdLengthDisplay.innerText = 10;
    const x = 10 * 5;
    slider.style.background = 'linear-gradient(90deg, hsl(120, 98%, 83%) '+x+'%, hsl(0, 0%, 0%) '+x+'%)';

    pwdStrengthBar('weak');
})

const characterOptions = {
    lowercase: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"],

    uppercase: [ "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"],

    number: [ "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],

    symbol: ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "+", "-", "=", "/", "{", "?", ">", "<", "|"]
}

const shuffle = (array, length) => {
    let currentIndex = array.length, randomIndex;
  
    while (currentIndex > 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--; 
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]]
    }
    return array.slice(0, length);
}


const pwdStrengthBar = (msg) => {
    strengthBars.forEach((strengthBar) => {
        if(strengthBar.classList.contains(msg)) {
            strengthBar.style.backgroundColor = 'white';
            pwdStrengthDisplay.innerText = msg;
        } else {
            strengthBar.style.backgroundColor = '';
        }
    })
}

const pwdStrengthChecker = (pwdLength, checkedItems) => {
    let checked = checkedItems.length;

    if(checked === 0) {
        console.log("Checkboxes can't be empty")
        inputError.innerText = "Checkboxes can't be empty";
        inputError.style.color = 'red';
        pwdStrengthBar('weak')
    }

    else if(checked === 1 && pwdLength < 12 || 
        checked === 2 && pwdLength < 10 ||
        checked === 3 && pwdLength < 7)
        {
            pwdStrengthBar('weak')
            inputError.innerText = "";
    }

    else if (checked === 1 && pwdLength > 11 ||
        checked === 2 && pwdLength > 9 ||
        checked === 4 && pwdLength < 6
        ) {
            pwdStrengthBar('medium')
            inputError.innerText = "";
    }

    else if(checked === 3 && pwdLength > 6 ||
        checked === 4 && pwdLength > 5
        ) {
            pwdStrengthBar('strong')
            inputError.innerText = "";
    }
}

const inputsEntered = () => {
    let pwdLength;
    let checked = [];

    pwdLength = Number(slider.value);
    pwdLengthDisplay.innerText = Number(slider.value);
    bgPercent = Number(slider.value) * 5;

    slider.style.background = 'linear-gradient(90deg, hsl(120, 98%, 83%) '+bgPercent+'%, hsl(0, 0%, 0%) '+bgPercent+'%)';
    
    form.querySelectorAll('[type=checkbox]').forEach(checkbox => {
        if(checkbox.checked === true) {
           checkbox.classList.add(checkbox.value);
           checked.push(checkbox.classList[0])
        } else {
            checkbox.classList.remove('checked');
        }
    })
    
    pwdStrengthChecker(pwdLength, checked);

    return {checked, pwdLength};
}

const generatePassword = (checked, pwdLength) => {
    let mergedCharacters = [];
    let checkedInputLength = checked.length;
    let passwordLengthPerCharacters = Math.ceil((Number(pwdLength)/checkedInputLength));

    checked.forEach((key) => {
        mergedCharacters.push(shuffle(characterOptions[key], passwordLengthPerCharacters))
    })
    generatedPwdInput.value = (shuffle(mergedCharacters.flat(1), pwdLength)).join('');
}

const copyPassword = () => {
    generatedPassword.setSelectionRange(0, 999999);
    navigator.clipboard.writeText(generatedPassword.value)
    copiedMessage.innerText = 'copied!';
    copiedMessage.style.color = 'hsl(120, 98%, 83%)';
    setTimeout(()=>{
        copiedMessage.innerText = '';
    }, 1000)
}

form.addEventListener('change', () => inputsEntered());

form.addEventListener('submit', (e) => {
    e.preventDefault()
    
    generatePassword((inputsEntered()).checked, (inputsEntered()).pwdLength)
})

copyIcon.addEventListener('click', copyPassword)

