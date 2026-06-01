import { auth, db } from "./firebase-config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/* =====================
   CHECK LOGIN STATUS
===================== */

onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    try {

        const userRef = doc(db, "users", user.uid);

        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {

            const data = userSnap.data();

            const usernameElement =
                document.getElementById("username");

            if (usernameElement) {
                usernameElement.innerText =
                    data.username || "Crewmate";
            }

            const emailElement =
                document.getElementById("userEmail");

            if (emailElement) {
                emailElement.innerText =
                    data.email || user.email;
            }

        }

    } catch (error) {

        console.error(error);

    }

});

/* =====================
   LOAD ANNOUNCEMENT
===================== */

window.loadAnnouncement = function () {

    const announcement =
        localStorage.getItem("announcement");

    const box =
        document.getElementById("announcementBox");

    if (box) {

        box.innerHTML =
            announcement ||
            "No announcements available.";

    }

};

/* =====================
   DEMO FRIENDS
===================== */

window.loadFriends = function () {

    const friendList =
        document.getElementById("friendList");

    if (!friendList) return;

    const friends = [
        "RedPlayer",
        "BlueCrewmate",
        "GreenGhost",
        "PurpleSus"
    ];

    friendList.innerHTML = "";

    friends.forEach(friend => {

        friendList.innerHTML += `
            <div class="friend">
                ${friend}
            </div>
        `;

    });

};

/* =====================
   LOAD PAGE DATA
===================== */

window.onload = () => {

    loadAnnouncement();
    loadFriends();

};