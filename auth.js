import { auth } from "./firebase-config.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

/* =====================
   SIGN UP
===================== */

window.signup = async function(){

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    try{

        await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        alert("Account Created Successfully!");

        window.location.href =
        "login.html";

    }catch(error){

        alert(error.message);

    }

};

/* =====================
   LOGIN
===================== */

window.login = async function(){

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    try{

        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        alert("Login Successful!");

        window.location.href =
        "dashboard.html";

    }catch(error){

        alert(error.message);

    }

};

/* =====================
   LOGOUT
===================== */

window.logout = async function(){

    try{

        await signOut(auth);

        alert("Logged Out!");

        window.location.href =
        "login.html";

    }catch(error){

        alert(error.message);

    }

};