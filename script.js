document.getElementById("contactForm")
    .addEventListener("submit", function (e) {

        e.preventDefault();

        let name =
            document.getElementById("name").value;

        let email =
            document.getElementById("email").value;

        let message =
            document.getElementById("message").value;

        if (name === "" || email === "" || message === "") {
            document.getElementById("result").innerHTML =
                "Please fill all fields";
            return;
        }

        let emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            document.getElementById("result").innerHTML =
                "Invalid Email";
            return;
        }

        document.getElementById("result").innerHTML =
            "Form Submitted Successfully!";
    });