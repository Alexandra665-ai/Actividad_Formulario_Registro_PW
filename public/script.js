document.addEventListener('DOMContentLoaded', function () {

    const form = document.getElementById('registrationForm');
    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    const submitButton = document.getElementById('submitButton');

    const usernameError = document.getElementById('usernameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');
    const successMessage = document.getElementById('successMessage');

    const validationRules = {
        username: /^[a-zA-Z0-9]{6,}$/,
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/
    };

    //==========================
    // VALIDAR USUARIO
    //==========================

    function validateUsername() {

        const value = username.value.trim();

        if (validationRules.username.test(value)) {

            username.classList.add('valid');
            username.classList.remove('invalid');

            usernameError.className = "error-message";
            usernameError.textContent = "";

        } else {

            username.classList.add('invalid');
            username.classList.remove('valid');

            usernameError.className = "error-message";
            usernameError.textContent = "✖ El nombre de usuario debe tener al menos 6 caracteres y no contener caracteres especiales.";
        }

        checkFormValidity();
    }

    //==========================
    // VALIDAR CORREO
    //==========================

    function validateEmail() {

        const value = email.value.trim();

        if (validationRules.email.test(value)) {

            email.classList.add('valid');
            email.classList.remove('invalid');

            emailError.className = "error-message";
            emailError.textContent = "";

        } else {

            email.classList.add('invalid');
            email.classList.remove('valid');

            emailError.className = "error-message";
            emailError.textContent = "✖ La dirección de correo electrónico no es válida.";
        }

        checkFormValidity();
    }

    //==========================
    // VALIDAR CONTRASEÑA
    //==========================

    function validatePassword() {

        const value = password.value;

        if (validationRules.password.test(value)) {

            password.classList.add('valid');
            password.classList.remove('invalid');

            passwordError.className = "error-message";
            passwordError.textContent = "";

        } else {

            password.classList.add('invalid');
            password.classList.remove('valid');

            passwordError.className = "error-message";
            passwordError.textContent = "✖ La contraseña debe tener al menos 8 caracteres, incluyendo una mayúscula, una minúscula y un número.";
        }

        validateConfirmPassword();
        checkFormValidity();
    }

    //==========================
    // VALIDAR CONFIRMAR CONTRASEÑA
    //==========================

    function validateConfirmPassword() {

        if (confirmPassword.value === password.value && confirmPassword.value !== "") {

            confirmPassword.classList.add('valid');
            confirmPassword.classList.remove('invalid');

            confirmPasswordError.className = "error-message";
            confirmPasswordError.textContent = "";

        } else {

            confirmPassword.classList.add('invalid');
            confirmPassword.classList.remove('valid');

            confirmPasswordError.className = "error-message";
            confirmPasswordError.textContent = "✖ Las contraseñas no coinciden.";
        }

        checkFormValidity();
    }

    //==========================
    // DISPONIBILIDAD
    //==========================

    function checkAvailability(value, type) {

        fetch('http://localhost:3000/check-availability', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({ type, value })

        })

            .then(response => response.json())

            .then(data => {

                if (type === 'username') {

                    if (data.available) {

                        username.classList.add('valid');
                        username.classList.remove('invalid');

                        usernameError.className = "success-text";
                        usernameError.textContent = "✔ Nombre de usuario disponible.";

                    } else {

                        username.classList.add('invalid');
                        username.classList.remove('valid');

                        usernameError.className = "error-message";
                        usernameError.textContent = "✖ Nombre de usuario no disponible.";
                    }

                }

                if (type === 'email') {

                    if (data.available) {

                        email.classList.add('valid');
                        email.classList.remove('invalid');

                        emailError.className = "success-text";
                        emailError.textContent = "✔ Correo electrónico disponible.";

                    } else {

                        email.classList.add('invalid');
                        email.classList.remove('valid');

                        emailError.className = "error-message";
                        emailError.textContent = "✖ Correo electrónico no disponible.";
                    }

                }

                checkFormValidity();

            })

            .catch(error => console.error(error));

    }

    //==========================
    // VALIDAR FORMULARIO
    //==========================

    function checkFormValidity() {

        const isFormValid =
            username.classList.contains('valid') &&
            email.classList.contains('valid') &&
            password.classList.contains('valid') &&
            confirmPassword.classList.contains('valid');

        submitButton.disabled = !isFormValid;
    }

    //==========================
    // EVENTOS
    //==========================

    username.addEventListener('input', validateUsername);
    email.addEventListener('input', validateEmail);
    password.addEventListener('input', validatePassword);
    confirmPassword.addEventListener('input', validateConfirmPassword);

    username.addEventListener('blur', function () {

        if (username.classList.contains('valid')) {
            checkAvailability(username.value.trim(), 'username');
        }

    });

    email.addEventListener('blur', function () {

        if (email.classList.contains('valid')) {
            checkAvailability(email.value.trim(), 'email');
        }

    });

    //==========================
    // REGISTRAR
    //==========================

    form.addEventListener('submit', function (event) {

        event.preventDefault();

        validateUsername();
        validateEmail();
        validatePassword();
        validateConfirmPassword();

        if (!submitButton.disabled) {

            fetch('http://localhost:3000/register', {

                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({

                    username: username.value.trim(),
                    email: email.value.trim(),
                    password: password.value

                })

            })

                .then(response => response.json())

                .then(data => {

                    successMessage.style.display = 'block';

                    if (data.success) {

                        successMessage.textContent = " ¡Registro exitoso!";
                        successMessage.style.color = "#2e7d32";

                        form.reset();

                        username.classList.remove('valid', 'invalid');
                        email.classList.remove('valid', 'invalid');
                        password.classList.remove('valid', 'invalid');
                        confirmPassword.classList.remove('valid', 'invalid');

                        usernameError.textContent = "";
                        emailError.textContent = "";
                        passwordError.textContent = "";
                        confirmPasswordError.textContent = "";

                        usernameError.className = "error-message";
                        emailError.className = "error-message";
                        passwordError.className = "error-message";
                        confirmPasswordError.className = "error-message";

                        submitButton.disabled = true;

                    } else {

                        successMessage.textContent = data.message;
                        successMessage.style.color = "red";
                    }

                })

                .catch(error => console.error(error));

        }

    });

});