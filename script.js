const form = document.querySelector('#registro'); 
const usuario = document.querySelector('#usuario'); 
const email = document.querySelector('#email'); 
const senha = document.querySelector('#senha'); 
const confirmacaoSenha = document.querySelector('#confirmacao-senha'); 
const toggleSenha = document.querySelector("#toggleSenha"); 
const toggleConfirmacaoSenha = document.querySelector("#toggleConfirmacaoSenha"); 

const isRequired = value => value === '' ? false : true;
const isBetween = (length, min, max) => length < min || length > max ? false : true;

const isEmailValid = (email) => {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email);
};

const isPasswordSecure = (senha) => {
 
    const re = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\\$%\\^&\\*])(?=.{8,})");
    return re.test(senha);
};
const showsError = (input, message) => {
    const formField = input.parentElement;

    formField.classList.remove('success');
    formField.classList.add('error');

    const error = formField.querySelector('small');
    error.textContent = message; 
};

const showsSuccess = (input) => {
    const formField = input.parentElement;
    
    formField.classList.remove('error');
    formField.classList.add('success');
    
    const error = formField.querySelector('small');
    error.textContent = '';
};

const checkUsername = () => {
    let valid = false;
    const min = 3, max = 25;
    const usuarioVal = usuario.value.trim(); 
    
    if (!isRequired(usuarioVal)) {
        showsError(usuario, 'Usuário não pode ficar em branco.');
    } else if (!isBetween(usuarioVal.length, min, max)) { 
        showsError(usuario, `Usuário deve ter entre ${min} e ${max} caracteres.`);
    } else {
        showsSuccess(usuario);
        valid = true;
    }
    return valid;
};

const checkEmail = () => {
    let valid = false;
    const emailVal = email.value.trim();
    
    if (!isRequired(emailVal)) {
        showsError(email, 'E-mail não pode ficar em branco.');
    } else if (!isEmailValid(emailVal)) { 
        showsError(email, 'E-mail inválido.')
    } else {
        showsSuccess(email);
        valid = true;
    }
    return valid;
};

const checkPassword = () => {
    let valid = false;
    const senhaVal = senha.value.trim();
    
    if (!isRequired(senhaVal)) {
        showsError(senha, 'Senha não pode ficar em branco.');
    } else if (!isPasswordSecure(senhaVal)) { 
        showsError(senha, 'Senha tem que ter no mínimo 8 caracteres que incluem pelo menos 1 minúsculo, 1 maiúsculo, 1 número, e 1 caractere especial (!@#$%^&*)');
    } else {
        showsSuccess(senha);
        valid = true;
    }
    return valid;
};

const checkConfirmPassword = () => {
    let valid = false;
    const confirmacaoSenhaVal = confirmacaoSenha.value.trim();
    const senhaVal = senha.value.trim();
    
    if (!isRequired(confirmacaoSenhaVal)) {
        showsError(confirmacaoSenha, 'Confirmação de senha é obrigatória.');
    } else if (senhaVal !== confirmacaoSenhaVal) { 
        showsError(confirmacaoSenha, 'Senha e confirmação de senha são diferentes');
    } else {
        showsSuccess(confirmacaoSenha);
        valid = true;
    }
    return valid;
};

// ----------------------------------------------------------------------
// MANIPULADORES DE EVENTOS
// ----------------------------------------------------------------------

form.addEventListener('submit', function (e) {
 
    e.preventDefault(); 
    

    const isUserNameValid = checkUsername();
    const isEmailValid = checkEmail();
    const isPasswordValid = checkPassword();
    const isConfirmationValid = checkConfirmPassword();
    
    if (isUserNameValid && isEmailValid && isPasswordValid && isConfirmationValid) {
        window.location.href = "./index.html";
    }
});

toggleSenha.addEventListener("click", function () {
    const type = senha.getAttribute("type") === "password" ? "text" : "password";
    senha.setAttribute("type", type);
    

    this.classList.toggle("bi-eye");
});

toggleConfirmacaoSenha.addEventListener("click", function () {

    const type = confirmacaoSenha.getAttribute("type") === "password" ? "text" : "password";
    confirmacaoSenha.setAttribute("type", type);
    
    this.classList.toggle("bi-eye");
});