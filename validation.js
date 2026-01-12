function validateForm() {

    var fname = document.regForm.fname.value.trim();
    var lname = document.regForm.lname.value.trim();
    var password = document.regForm.password.value;
    var email = document.regForm.email.value.trim();
    var mobile = document.regForm.mobile.value.trim();
    var address = document.regForm.address.value.trim();

    // First Name Validation
    var namePattern = /^[A-Za-z]+$/;
    if (fname === "") {
        alert("First Name cannot be empty");
        return false;
    }
    if (!fname.match(namePattern) || fname.length < 6) {
        alert("First Name must contain only alphabets and at least 6 characters");
        return false;
    }

    // Password Validation
    if (password === "") {
        alert("Password cannot be empty");
        return false;
    }
    if (password.length < 6) {
        alert("Password must be at least 6 characters long");
        return false;
    }

    // Email Validation
    var emailPattern = /^[a-zA-Z0-9._]+@[a-zA-Z0-9]+\.[a-zA-Z]{2,}$/;
    if (email === "") {
        alert("Email cannot be empty");
        return false;
    }
    if (!email.match(emailPattern)) {
        alert("Invalid Email Format");
        return false;
    }

    // Mobile Number Validation
    var mobilePattern = /^[0-9]{10}$/;
    if (mobile === "") {
        alert("Mobile Number cannot be empty");
        return false;
    }
    if (!mobile.match(mobilePattern)) {
        alert("Mobile Number must contain exactly 10 digits");
        return false;
    }

    // Last Name Validation
    if (lname === "") {
        alert("Last Name cannot be empty");
        return false;
    }

    // Address Validation
    if (address === "") {
        alert("Address cannot be empty");
        return false;
    }

    alert("Registration Successful!");
    return true;
}
