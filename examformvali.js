function validation(){
    let Username = document.getElementById("name").value;
    let Password = document.getElementById("password").value;
    let ConfirmPassword = document.getElementById("cpassword").value;
    let Email = document.getElementById("email").value;
    let Phonenumber = document.getElementById("phone").value;

if(username===""|| password===""|| cpassword===""|| email===""|| phone===""){
    alert("All field are requird");
    return false;
}
 
if(password!==cpassword){
    alert("Password do not match");
    return false;
}
if(password.length<8){
    alert("Password lenght must at least 8 characters");
    return false;
}
 if(!email.includes("@")|| !email.includes(".")){
    alert("Invalid email address");
    return false;
 }
let phonenoPattern=/^[98][0-9]{9}$/;
    if(!phonenoPattern.test(phoneno)){
        alert("enter a valid phone no.")
        return false;
    }
    alert("Login Successful.!");
    return true;
}