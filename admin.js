import { auth, db } from "./firebase-config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/* =========================
   ADMIN AUTH CHECK
========================= */

onAuthStateChanged(auth, (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    console.log("Admin Logged In:", user.email);

});

/* =========================
   LOAD USERS
========================= */

window.loadUsers = async function(){

    const userContainer =
        document.getElementById("userList");

    if(!userContainer) return;

    userContainer.innerHTML =
        "<p>Loading users...</p>";

    try{

        const querySnapshot =
            await getDocs(
                collection(db, "users")
            );

        let html = "";

        querySnapshot.forEach((doc) => {

            const data = doc.data();

            html += `
                <div class="user-card">
                    <h3>${data.username || "Unknown"}</h3>
                    <p>${data.email || "No Email"}</p>
                </div>
            `;

        });

        if(html === ""){
            html = "<p>No users found.</p>";
        }

        userContainer.innerHTML = html;

    }
    catch(error){

        console.error(error);

        userContainer.innerHTML =
            "<p>Error loading users.</p>";

    }

};

/* =========================
   ANNOUNCEMENTS
========================= */

window.publishAnnouncement = function(){

    const text =
        document.getElementById(
            "announcementText"
        ).value;

    if(text.trim() === ""){

        alert(
            "Please enter an announcement."
        );

        return;
    }

    localStorage.setItem(
        "announcement",
        text
    );

    alert(
        "Announcement Published!"
    );

};

/* =========================
   SITE STATS
========================= */

window.loadStats = async function(){

    try{

        const snapshot =
            await getDocs(
                collection(db, "users")
            );

        const totalUsers =
            snapshot.size;

        const statBox =
            document.getElementById(
                "totalUsers"
            );

        if(statBox){

            statBox.innerText =
                totalUsers;

        }

    }
    catch(error){

        console.error(error);

    }

};

/* =========================
   PAGE LOAD
========================= */

window.onload = () => {

    loadUsers();
    loadStats();

};