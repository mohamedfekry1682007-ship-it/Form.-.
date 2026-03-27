function mohamed() {
    var name = document.getElementById('name').value
    var mail = document.getElementById('mail').value
    var phone = document.getElementById('phone').value
    var password = document.getElementById('password').value
    var pass = document.getElementById('pass').value
    var error = document.getElementById('error')
    var text = ''

if(name.length < 3){
text ='Please Enter Valid User-Name!'
error.innerHTML = text
return false;
}

else if(mail.length < 10 || mail.indexOf('@gmail.com') == -1){
text ='Please Enter Valid Email!'
error.innerHTML = text
return false;
}

else if( phone.length != 11 || isNaN(phone)){
text ='Please Enter Valid Number-Phone!'
error.innerHTML = text
return false;
}

else if(password.length < 6){
text ='Please Enter Valid password!'
error.innerHTML = text
return false;
}

else if(pass.length =! password){
text ='Passwords Do Not Match!'
error.innerHTML = text
return false;
}

else{
    alert('Form Submitted Successfully')
}
}