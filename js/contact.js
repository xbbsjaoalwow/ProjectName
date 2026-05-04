function formContact(event){
    event.preventDefault()
    let firstName = document.getElementById("firstname").value
    let lastName = document.getElementById("lastname").value
    let email = document.getElementById("email").value
    let comment = document.getElementById("comment").value
    let alert = document.getElementById("alert")
   alert.style.display = "block"
   
    if (comment != "" && lastName != "" && email != "" && firstName != "") {
        alert.textContent = "Thank You "+firstName+" "+lastName+"."
        alert.classList.add("alert-success")
        alert.classList.remove("alert-danger")
         
    }else{
 alert.textContent = "Fill all the fields"
 alert.classList.add("alert-danger")
 alert.classList.remove("alert-success")
    }
    setTimeout(() => {
        alert.style.display = "none"
    }, 5000);
    document.getElementById("contactForm").reset();

}