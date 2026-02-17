function showAlert() {
    alert("Project details coming soon!");
}

document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if(name && email && message){
        alert("Message sent successfully!");
        document.getElementById("contactForm").reset();
    } else {
        alert("Please fill all fields");
    }
});
