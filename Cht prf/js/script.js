document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
        from_name: document.getElementById("name").value,
        from_email: document.getElementById("email").value,
        message: document.getElementById("message").value
    })
    .then(() => {
        alert("Message sent successfully!");
    }, (error) => {
        alert("Failed to send message. Try again!");
    });
});
