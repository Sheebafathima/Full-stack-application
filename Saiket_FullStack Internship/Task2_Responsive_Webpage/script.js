function changeTheme(){

document.body.classList.toggle("dark");

}

function validateForm(){

let name=document.getElementById("name").value;

let email=document.getElementById("email").value;

if(name==""){

alert("Enter Name");

return false;

}

if(email==""){

alert("Enter Email");

return false;

}

alert("Submitted Successfully");

return true;

}