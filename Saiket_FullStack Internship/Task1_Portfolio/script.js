function validateForm(){

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if(name==""){
        alert("Please enter name");
        return false;
    }

    if(email==""){
        alert("Please enter email");
        return false;
    }

    alert("Form Submitted Successfully");

    return true;
}