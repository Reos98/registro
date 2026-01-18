const form = document.getElementById('registrationForm');
const inputs = document.querySelectorAll('#registrationForm input');
const submitBtn = document.getElementById('submitBtn');

// Expresiones regulares
const patterns = {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    password: /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/
};

const validate = (input) => {
    const id = input.id;
    let isValid = false;
    let message = "";

    switch (id) {
        case 'nombre':
            isValid = input.value.trim().length >= 3;
            message = isValid ? "" : "El nombre debe tener al menos 3 caracteres.";
            break;
        case 'email':
            isValid = patterns.email.test(input.value);
            message = isValid ? "" : "Ingresa un correo válido.";
            break;
        case 'password':
            isValid = patterns.password.test(input.value);
            message = isValid ? "" : "Mínimo 8 caracteres, un número y un símbolo.";
            break;
        case 'confirmPassword':
            const pass = document.getElementById('password').value;
            isValid = input.value === pass && input.value !== "";
            message = isValid ? "" : "Las contraseñas no coinciden.";
            break;
        case 'edad':
            isValid = parseInt(input.value) >= 18;
            message = isValid ? "" : "Debes ser mayor de 18 años.";
            break;
    }

    toggleStyles(input, isValid, message);
    checkFormValidity();
};

const toggleStyles = (input, isValid, message) => {
    const errorSpan = document.getElementById(`error-${input.id}`);
    if (isValid) {
        input.classList.remove('invalid');
        input.classList.add('valid');
        errorSpan.textContent = "";
    } else {
        input.classList.remove('valid');
        input.classList.add('invalid');
        errorSpan.textContent = message;
    }
};

const checkFormValidity = () => {
    const allValid = Array.from(inputs).every(input => input.classList.contains('valid'));
    submitBtn.disabled = !allValid;
};

// Event Listeners
inputs.forEach(input => {
    input.addEventListener('input', (e) => validate(e.target));
    input.addEventListener('blur', (e) => validate(e.target));
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("¡Formulario enviado con éxito!");
    form.reset();
    inputs.forEach(i => i.classList.remove('valid', 'invalid'));
    submitBtn.disabled = true;
});

form.addEventListener('reset', () => {
    setTimeout(() => {
        inputs.forEach(i => {
            i.classList.remove('valid', 'invalid');
            document.getElementById(`error-${i.id}`).textContent = "";
        });
        submitBtn.disabled = true;
    }, 10);
});