function validateForm() 
{

const name = document.getElementById('name').value;
const email = document.getElementById('email').value;
const telefone = document.getElementById('telefone').value;
const message = document.getElementById('message').value;

if(name === '' || email === '' || telefone === '' || message === '') 
{
    alert('Todos os campos são obrigatórios!');
    return false;
}

if(name.length < 3 || name.length > 50) 
{
    alert('O nome deve ter entre 3 e 50 caracteres!');
    return  false;
}

if(email.length < 5 || email.length >50) 
{
    alert('O email deve ter entre 5 e 50 caracteres!');
    return  false;
}

if(telefone.length <15 || telefone.length >9) 
{
    alert('O telefone deve ter entre 5 e 50 caracteres!');
    return  false;
}

const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
if(!emailPattern.test(email))
{
    alert('Por favor, insira um email válido!');
    return false;
}

return true;
}

const telefonePattern = /^\(\d{2}\) \d{5}-\d{4}$/;
if(!telefonePattern.test(telefone))
{
    alert('Por favor, insira um telefone válido!');
    return false;
}

return true;
}

document.getElementById('contactForm').addEventListener('submit', function(event){
    event.preventDefault();
    if(validateForm())
    {
        alert("Formulário Validado!");
    }

    /*const name = document.getElementById('name').value=""; /*Limpar o campo de nome*/
    /*const email = document.getElementById('email').value=""; /*Limpar o campo de email*/
    /*const telefone = document.getElementById('telefone').value=""; /*Limpar o campo de telefone*/
    /*const message = document.getElementById('message').value=""; /*Limpar o campo de mensagem*/
})