import { 
    auth, 
    db, 
    doc, 
    onSnapshot, 
    collection, 
    onAuthStateChanged, 
    signOut, 
    ALLOWED_EMAIL_DOMAIN 
} from './firebase-config.js';

document.addEventListener("DOMContentLoaded", () => {
    const path = window.location.pathname;
    const isGLBajajPage = path.includes('collegepyp.html') || path.includes('signin.html') || path.includes('finishSignUp.html');
    if (!isGLBajajPage) return;

    const navMenu = document.querySelector("#nav-menu ul");
    if (!navMenu) return;

    // Figure out relative path prefix (root vs /pages/)
    const isInPages = path.startsWith('/pages/') || path.includes('/pages/');
    const prefix = isInPages ? '../' : '';
    const signInHref = isInPages ? 'signin.html' : 'pages/signin.html';

    // =============================================
    // 1. Remove the old "Admin" link (we now gate the whole site)
    //    — only keep it if it points to /pages/admin.html specifically
    //    and user can access via the gate
    // =============================================
    const adminLinks = navMenu.querySelectorAll('a[href*="login.html"]');
    adminLinks.forEach(link => link.parentElement && link.parentElement.remove());

    // =============================================
    // 2. Create User Info + Sign Out container
    // =============================================
    const authLi = document.createElement("li");
    authLi.id = "nav-auth-item";
    authLi.style.display = "none"; // Hidden until we know state

    const authContainer = document.createElement("div");
    authContainer.style.display = "inline-flex";
    authContainer.style.alignItems = "center";
    authContainer.style.gap = "0.75rem";

    // User email chip
    const userChip = document.createElement("span");
    userChip.id = "nav-user-chip";
    userChip.style.display = "inline-flex";
    userChip.style.alignItems = "center";
    userChip.style.gap = "0.5rem";
    userChip.style.padding = "0.4rem 0.85rem";
    userChip.style.background = "rgba(31, 31, 31, 0.62)";
    userChip.style.border = "1px solid rgba(255, 255, 255, 0.1)";
    userChip.style.borderRadius = "50px";
    userChip.style.fontSize = "0.85rem";
    userChip.style.fontWeight = "500";
    userChip.style.color = "rgba(255, 255, 255, 0.88)";
    userChip.style.fontFamily = "'Inter', 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif";
    userChip.style.maxWidth = "260px";
    userChip.style.overflow = "hidden";
    userChip.style.textOverflow = "ellipsis";
    userChip.style.whiteSpace = "nowrap";
    userChip.style.backdropFilter = "blur(20px)";
    userChip.style.webkitBackdropFilter = "blur(20px)";

    const avatarIcon = document.createElement("i");
    avatarIcon.className = "fas fa-user-circle";
    avatarIcon.style.fontSize = "1rem";
    userChip.appendChild(avatarIcon);

    const emailSpan = document.createElement("span");
    emailSpan.id = "nav-user-email";
    emailSpan.textContent = `user${ALLOWED_EMAIL_DOMAIN}`;
    userChip.appendChild(emailSpan);

    // Sign Out button
    const signOutBtn = document.createElement("a");
    signOutBtn.href = "#";
    signOutBtn.id = "nav-signout-btn";
    signOutBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i> Sign Out';
    signOutBtn.style.display = "inline-flex";
    signOutBtn.style.alignItems = "center";
    signOutBtn.style.gap = "0.4rem";
    signOutBtn.style.color = "#f87171";
    signOutBtn.style.fontWeight = "600";
    signOutBtn.style.fontSize = "0.875rem";
    signOutBtn.style.cursor = "pointer";
    signOutBtn.style.padding = "0.4rem 0.6rem";
    signOutBtn.style.borderRadius = "8px";
    signOutBtn.style.transition = "all 0.2s ease";
    signOutBtn.title = "Sign out of your account";

    signOutBtn.addEventListener("mouseenter", () => {
        signOutBtn.style.background = "rgba(239, 68, 68, 0.12)";
        signOutBtn.style.color = "#ef4444";
    });
    signOutBtn.addEventListener("mouseleave", () => {
        signOutBtn.style.background = "transparent";
        signOutBtn.style.color = "#f87171";
    });

    signOutBtn.addEventListener("click", async (e) => {
        e.preventDefault();
        signOutBtn.disabled = true;
        signOutBtn.style.opacity = "0.5";
        signOutBtn.style.pointerEvents = "none";

        try {
            await signOut(auth);
            try { 
                sessionStorage.removeItem('postLoginRedirect'); 
                localStorage.removeItem('whatin_gl_user');
            } catch (_) {}
            window.location.replace(signInHref);
        } catch (error) {
            console.error("Sign Out Error:", error);
            signOutBtn.disabled = false;
            signOutBtn.style.opacity = "1";
            signOutBtn.style.pointerEvents = "auto";
            alert("Failed to sign out. Please try again.");
        }
    });

    authContainer.appendChild(userChip);
    authContainer.appendChild(signOutBtn);
    authLi.appendChild(authContainer);
    navMenu.appendChild(authLi);

    // =============================================
    // 3. Floating Announcement / Direct Message Banner Container
    // =============================================
    let noticeContainer = document.getElementById("gl-student-announcement-bar");
    if (!noticeContainer) {
        noticeContainer = document.createElement("div");
        noticeContainer.id = "gl-student-announcement-bar";
        noticeContainer.style.cssText = "position: fixed; top: 75px; left: 50%; transform: translateX(-50%); z-index: 9999; max-width: 90%; width: 650px; pointer-events: none;";
        document.body.appendChild(noticeContainer);
    }

    function showStudentNotice(title, text, isPersonal = false) {
        if (!noticeContainer) return;
        noticeContainer.innerHTML = `
            <div style="pointer-events: auto; background: ${isPersonal ? 'rgba(99, 102, 241, 0.95)' : 'rgba(2, 132, 199, 0.95)'}; border: 1px solid rgba(255, 255, 255, 0.25); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border-radius: 16px; padding: 12px 18px; color: #fff; box-shadow: 0 15px 35px rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 8px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <i class="fas ${isPersonal ? 'fa-envelope-open-text' : 'fa-bullhorn'}" style="font-size: 1.2rem; color: #fff;"></i>
                    <div>
                        <strong style="font-size: 0.88rem; display: block; letter-spacing: 0.3px;">${title}</strong>
                        <span style="font-size: 0.8rem; opacity: 0.95;">${text}</span>
                    </div>
                </div>
                <button onclick="this.parentElement.remove()" style="background: rgba(255,255,255,0.15); border: none; color: #fff; width: 26px; height: 26px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 0.75rem;">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
    }

    // =============================================
    // 4. Listen to Firebase Auth State & Block Enforcement
    // =============================================
    let unsubscribeUserDoc = null;
    let unsubscribeBroadcasts = null;

    onAuthStateChanged(auth, async (user) => {
        if (user) {
            authLi.style.display = "block";
            const emailEl = document.getElementById("nav-user-email");
            
            // Check localStorage cached name first
            let cachedUser = null;
            try {
                cachedUser = JSON.parse(localStorage.getItem('whatin_gl_user') || '{}');
            } catch (_) {}

            if (emailEl) {
                emailEl.textContent = cachedUser.name || user.displayName || user.email || user.phoneNumber || "Student";
            }

            // Real-time listener on student document in Firestore to check block status & direct messages
            const userDocRef = doc(db, "gl_users", user.uid);
            if (unsubscribeUserDoc) unsubscribeUserDoc();
            unsubscribeUserDoc = onSnapshot(userDocRef, async (snap) => {
                if (snap.exists()) {
                    const data = snap.data();
                    
                    // 🛑 BLOCK CHECK: If admin blocked this user, kick them out immediately!
                    if (data.isBlocked) {
                        alert("🚫 Your account has been blocked by Administrator (Dushyant Saini).\nYou have been signed out.");
                        try {
                            localStorage.removeItem('whatin_gl_user');
                            await signOut(auth);
                        } catch (_) {}
                        window.location.replace(signInHref);
                        return;
                    }

                    if (emailEl && data.name) {
                        emailEl.textContent = data.name;
                    }

                    // Direct Message Check from Admin
                    if (data.directMessage && data.directMessage.text && !data.directMessage.read) {
                        showStudentNotice(`Message from ${data.directMessage.sender || 'Dushyant Saini'}`, data.directMessage.text, true);
                    }
                }
            });

            // Listen to Global Broadcasts
            if (unsubscribeBroadcasts) unsubscribeBroadcasts();
            unsubscribeBroadcasts = onSnapshot(collection(db, "gl_broadcasts"), (snap) => {
                if (!snap.empty) {
                    const latest = snap.docs[snap.docs.length - 1].data();
                    if (latest && latest.active) {
                        showStudentNotice(`📢 ${latest.title || 'Announcement'}`, latest.text, false);
                    }
                }
            });

        } else {
            authLi.style.display = "none";
            if (unsubscribeUserDoc) unsubscribeUserDoc();
            if (unsubscribeBroadcasts) unsubscribeBroadcasts();
        }
    });
});
