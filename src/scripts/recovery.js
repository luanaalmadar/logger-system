const username = document.querySelector('#username-recovery');
const new_password = document.querySelector('#new-password-recovery');
const confirm_newpassword = document.querySelector('#confirm-new-password-recovery');
const button = document.querySelector('#button-recovery');

button.addEventListener('click', (event) => {
    event.preventDefault();

    const usernameValue = username.value;
    const newpassordvalue = new_password.value;
    const confirmnewpasswordvalue = confirm_newpassword.value;

    const usernamesession = sessionStorage.getItem('username');

    if (
        usernameValue === '' ||
        newpassordvalue === '' ||
        confirmnewpasswordvalue === ''
    ) {
        alert('prencha todos os campos.');
        return;
    };

    if (usernameValue !== usernamesession) {
        alert('Usuário não encontrado.');
        return;
    };

    if (newpassordvalue !== confirmnewpasswordvalue) {
        alert('Senhas não compatíveis.');
        return;
    };

    sessionStorage.setItem('password', newpassordvalue);

    alert('senha recuperada com sucesso.');

    window.location.href = './login.html';
});

const checkbox = document.querySelector('#checkbox-recovery');

checkbox.addEventListener('change',()=>{
    const type = new_password.getAttribute('type');

    if (type==='password'){
        new_password.setAttribute('type','text');
    }
})

