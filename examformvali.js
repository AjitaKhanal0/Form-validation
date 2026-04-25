function validateForm() {
    let username = document.getElementById("name").value;
    let password = document.getElementById("password").value;
    let cpassword = document.getElementById("cpassword").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    if (username === "" || password === "" || cpassword === "" || email === "" || phone === "") {
        alert("All fields are required");
        return false;
    }

    if (password !== cpassword) {
        alert("Password do not match");
        return false;
    }

    if (password.length < 8) {
        alert("Password length must be at least 8 characters");
        return false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Invalid email address");
        return false;
    }

    let phonenoPattern = /^[98][0-9]{9}$/;
    if (!phonenoPattern.test(phone)) {
        alert("Enter a valid phone no.");
        return false;
    }

    alert("Login Successful.!");
    return true;
}
