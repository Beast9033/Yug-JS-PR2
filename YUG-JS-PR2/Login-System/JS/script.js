let email = document.getElementById('email');
let password = document.getElementById('password');

let user = {
    email: "yug@g.com",
    password: "123"
}

function submitHandle() {

    if (email.value == user.email) {
        if (password.value == user.password) {
            alert("logged in!");
            formWrapper.innerHTML = `<h2>Hello User<h2/> <br/> <strong> ${email.value} <strong/>`
        } else {
            alert("incorrect pass");
        }
    } else {
        alert("user not found");
    }
}
