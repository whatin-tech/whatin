import { auth, db, doc, updateDoc, setDoc, signOut, onAuthStateChanged } from './firebase-config.js';

// Global Student Profile Manager for WHATIN Ecosystem
(function () {
    function initStudentProfile() {
        const stored = localStorage.getItem('whatin_gl_user');
        if (stored) {
            let user = null;
            try {
                user = JSON.parse(stored);
            } catch (e) {
                console.error("Invalid user data in storage:", e);
            }

            if (user && user.email) {
                // 1. Update Navbar Sign In link to show Student Profile
                updateNavbarWithProfile(user);

                // 2. Ensure Profile Modal is injected
                injectProfileModal(user);
            }
        }

        // 3. Listen to Firebase Auth state for automatic session sync (e.g. from Google popup)
        try {
            onAuthStateChanged(auth, (fbUser) => {
                if (fbUser && fbUser.email) {
                    const email = (fbUser.email || '').trim().toLowerCase();
                    let current = null;
                    try {
                        current = JSON.parse(localStorage.getItem('whatin_gl_user'));
                    } catch(e) {}

                    if (!current || current.email !== email || !current.name) {
                        const name = fbUser.displayName || (current && current.name) || email.split('@')[0];
                        const updatedUser = {
                            uid: fbUser.uid,
                            name: name,
                            email: email,
                            role: 'student',
                            college: email.endsWith('@glbajajgroup.org') ? 'GL Bajaj' : 'Student'
                        };
                        localStorage.setItem('whatin_gl_user', JSON.stringify(updatedUser));
                        updateNavbarWithProfile(updatedUser);
                        injectProfileModal(updatedUser);
                    }
                }
            });
        } catch (authErr) {
            console.warn("onAuthStateChanged setup warning:", authErr);
        }
    }

    function updateNavbarWithProfile(user) {
        // Find signin or admin links in navbars
        const navLinks = document.querySelectorAll('nav a[href*="login.html"], nav a[href*="signin.html"], a.admin-link, a.student-logged-in-link');
        
        navLinks.forEach(link => {
            link.href = 'javascript:void(0)';
            link.removeAttribute('target');
            link.classList.remove('admin-link');
            link.classList.add('student-logged-in-link');
            link.style.display = 'inline-flex';
            link.style.alignItems = 'center';
            link.style.color = '#ffffff';
            link.style.padding = '0';
            link.innerHTML = `
                <span class="student-profile-pill" style="
                    display: inline-flex;
                    align-items: center;
                    gap: 0.45rem;
                    background: linear-gradient(135deg, rgba(56, 189, 248, 0.15), rgba(99, 102, 241, 0.15));
                    border: 1px solid rgba(56, 189, 248, 0.4);
                    padding: 0.35rem 0.85rem;
                    border-radius: 50px;
                    color: #ffffff;
                    font-size: 0.84rem;
                    font-weight: 600;
                    box-shadow: 0 4px 15px rgba(56, 189, 248, 0.15);
                    cursor: pointer;
                    transition: all 0.25s ease;
                ">
                    <i class="fas fa-user-graduate" style="color: #38bdf8;"></i>
                    <span id="navStudentDisplayName" class="nav-student-display-name" style="max-width: 140px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHtml(user.name || 'Student')}</span>
                    <i class="fas fa-chevron-down" style="font-size: 0.68rem; opacity: 0.7;"></i>
                </span>
            `;

            const newLink = link.cloneNode(true);
            if (link.parentNode) {
                link.parentNode.replaceChild(newLink, link);
            }
            newLink.addEventListener('click', (e) => {
                e.preventDefault();
                openProfileModal();
            });
        });
    }

    function injectProfileModal(user) {
        if (document.getElementById('studentProfileModal')) return;

        const modalDiv = document.createElement('div');
        modalDiv.id = 'studentProfileModal';
        modalDiv.className = 'student-modal-backdrop';
        modalDiv.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.75);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            display: none;
            align-items: center;
            justify-content: center;
            z-index: 99999;
            padding: 20px;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        `;

        modalDiv.innerHTML = `
            <div class="student-profile-card" style="
                background: rgba(18, 18, 24, 0.95);
                border: 1px solid rgba(56, 189, 248, 0.35);
                box-shadow: 0 25px 60px rgba(0,0,0,0.8), 0 0 40px rgba(56, 189, 248, 0.12);
                border-radius: 24px;
                width: 100%;
                max-width: 440px;
                padding: 2rem 1.8rem;
                position: relative;
                color: #ffffff;
                text-align: center;
            ">
                <!-- Close [✖] Button -->
                <button type="button" id="spModalCloseBtn" style="
                    position: absolute;
                    top: 1.2rem;
                    right: 1.2rem;
                    width: 34px;
                    height: 34px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.08);
                    border: 1px solid rgba(255, 255, 255, 0.15);
                    color: rgba(255, 255, 255, 0.8);
                    font-size: 1.1rem;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.2s ease;
                " title="Close Profile">
                    <i class="fas fa-times"></i>
                </button>

                <!-- Avatar Badge -->
                <div style="
                    width: 68px;
                    height: 68px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, rgba(56, 189, 248, 0.2), rgba(99, 102, 241, 0.2));
                    border: 2px solid rgba(56, 189, 248, 0.5);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 1rem;
                    color: #38bdf8;
                    font-size: 1.9rem;
                    box-shadow: 0 0 20px rgba(56, 189, 248, 0.3);
                ">
                    <i class="fas fa-user-graduate"></i>
                </div>

                <h3 style="font-size: 1.35rem; font-weight: 700; margin: 0 0 0.35rem; font-family: 'Poppins', sans-serif;">GL Bajaj Student Profile</h3>
                
                <div style="display: inline-flex; align-items: center; gap: 6px; font-size: 0.76rem; font-weight: 700; color: #4ade80; background: rgba(74, 222, 128, 0.12); border: 1px solid rgba(74, 222, 128, 0.3); padding: 3px 10px; border-radius: 999px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 1.4rem;">
                    <i class="fas fa-shield-alt"></i> Verified College Student
                </div>

                <!-- Alert / Toast in Modal -->
                <div id="spModalAlert" style="display: none; padding: 0.65rem 0.9rem; border-radius: 10px; font-size: 0.82rem; margin-bottom: 1.1rem; text-align: left; line-height: 1.4;"></div>

                <form id="spProfileForm" style="text-align: left;">
                    <!-- Email Field (Read Only) -->
                    <div style="margin-bottom: 1rem;">
                        <label style="display: block; font-size: 0.8rem; font-weight: 600; color: rgba(255, 255, 255, 0.7); margin-bottom: 0.35rem;">
                            <i class="fas fa-envelope"></i> College Email Address
                        </label>
                        <div style="position: relative;">
                            <input type="text" value="${escapeHtml(user.email)}" readonly disabled style="
                                width: 100%;
                                padding: 0.8rem 1rem 0.8rem 2.5rem;
                                background: rgba(255, 255, 255, 0.04);
                                border: 1px solid rgba(255, 255, 255, 0.1);
                                border-radius: 12px;
                                color: rgba(255, 255, 255, 0.6);
                                font-size: 0.88rem;
                                box-sizing: border-box;
                                cursor: not-allowed;
                            ">
                            <i class="fas fa-lock" style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: rgba(255, 255, 255, 0.35); font-size: 0.85rem;"></i>
                        </div>
                        <div style="font-size: 0.74rem; color: #38bdf8; margin-top: 0.3rem;">
                            <i class="fas fa-check-circle"></i> Authenticated via @glbajajgroup.org OTP
                        </div>
                    </div>

                    <!-- Editable Name Field -->
                    <div style="margin-bottom: 1.35rem;">
                        <label for="spNameInput" style="display: block; font-size: 0.8rem; font-weight: 600; color: rgba(255, 255, 255, 0.85); margin-bottom: 0.35rem;">
                            <i class="fas fa-user-edit"></i> Full Name (Edit Anytime)
                        </label>
                        <div style="position: relative;">
                            <input type="text" id="spNameInput" value="${escapeHtml(user.name || '')}" placeholder="Enter your full name" style="
                                width: 100%;
                                padding: 0.8rem 1rem 0.8rem 2.5rem;
                                background: rgba(255, 255, 255, 0.08);
                                border: 1px solid rgba(56, 189, 248, 0.35);
                                border-radius: 12px;
                                color: #ffffff;
                                font-size: 0.92rem;
                                font-family: inherit;
                                box-sizing: border-box;
                                transition: all 0.25s ease;
                            " required>
                            <i class="fas fa-user" style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: #38bdf8; font-size: 0.85rem;"></i>
                        </div>
                        <div style="font-size: 0.74rem; color: rgba(255, 255, 255, 0.55); margin-top: 0.3rem;">
                            You can update your display name anytime.
                        </div>
                    </div>

                    <!-- Action Buttons -->
                    <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                        <button type="submit" id="spBtnSave" style="
                            width: 100%;
                            padding: 0.85rem;
                            border: none;
                            border-radius: 12px;
                            background: linear-gradient(135deg, #0284c7 0%, #38bdf8 100%);
                            color: #ffffff;
                            font-size: 0.92rem;
                            font-weight: 700;
                            cursor: pointer;
                            transition: all 0.25s ease;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            gap: 0.5rem;
                            box-shadow: 0 8px 20px rgba(56, 189, 248, 0.3);
                        ">
                            <i class="fas fa-save"></i> Save Changes
                        </button>

                        <button type="button" id="spBtnLogout" style="
                            width: 100%;
                            padding: 0.8rem;
                            border: 1px solid rgba(239, 68, 68, 0.4);
                            border-radius: 12px;
                            background: rgba(239, 68, 68, 0.12);
                            color: #fca5a5;
                            font-size: 0.88rem;
                            font-weight: 600;
                            cursor: pointer;
                            transition: all 0.25s ease;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            gap: 0.5rem;
                        ">
                            <i class="fas fa-sign-out-alt"></i> Log Out of Account
                        </button>
                    </div>
                </form>
            </div>
        `;

        document.body.appendChild(modalDiv);

        // Bind events
        const closeBtn = document.getElementById('spModalCloseBtn');
        const form = document.getElementById('spProfileForm');
        const logoutBtn = document.getElementById('spBtnLogout');
        const nameInput = document.getElementById('spNameInput');
        const alertBox = document.getElementById('spModalAlert');
        const saveBtn = document.getElementById('spBtnSave');

        closeBtn.addEventListener('click', closeProfileModal);
        modalDiv.addEventListener('click', (e) => {
            if (e.target === modalDiv) closeProfileModal();
        });

        // Save Profile Name
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const newName = nameInput.value.trim();
            if (!newName) {
                showModalAlert('Please enter a valid name.', 'error');
                return;
            }

            saveBtn.disabled = true;
            saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';

            try {
                // Update local storage
                user.name = newName;
                localStorage.setItem('whatin_gl_user', JSON.stringify(user));

                // Update Firestore if UID exists
                if (user.uid) {
                    try {
                        const userDoc = doc(db, 'gl_users', user.uid);
                        await setDoc(userDoc, { name: newName, updatedAt: new Date() }, { merge: true });
                    } catch (dbErr) {
                        console.warn("Could not sync name to Firestore immediately:", dbErr);
                    }
                }

                // Update Navbar
                const navDisplays = document.querySelectorAll('#navStudentDisplayName, .nav-student-display-name');
                navDisplays.forEach(el => el.textContent = newName);

                showModalAlert('🎉 Name updated successfully!', 'success');
                setTimeout(() => {
                    closeProfileModal();
                }, 1200);
            } catch (err) {
                console.error("Profile Update Error:", err);
                showModalAlert(err.message || 'Failed to update profile.', 'error');
            } finally {
                saveBtn.disabled = false;
                saveBtn.innerHTML = '<i class="fas fa-save"></i> Save Changes';
            }
        });

        // Logout
        logoutBtn.addEventListener('click', async () => {
            if (!confirm('Are you sure you want to log out of your student account?')) return;

            logoutBtn.disabled = true;
            logoutBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging out...';

            try {
                localStorage.removeItem('whatin_gl_user');
                await signOut(auth);
            } catch (err) {
                console.warn("SignOut error:", err);
            }

            window.location.reload();
        });

        function showModalAlert(text, type) {
            alertBox.style.display = 'block';
            if (type === 'error') {
                alertBox.style.background = 'rgba(239, 68, 68, 0.15)';
                alertBox.style.border = '1px solid rgba(239, 68, 68, 0.4)';
                alertBox.style.color = '#fca5a5';
            } else {
                alertBox.style.background = 'rgba(74, 222, 128, 0.15)';
                alertBox.style.border = '1px solid rgba(74, 222, 128, 0.4)';
                alertBox.style.color = '#86efac';
            }
            alertBox.textContent = text;
        }
    }

    function openProfileModal() {
        const modal = document.getElementById('studentProfileModal');
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    function closeProfileModal() {
        const modal = document.getElementById('studentProfileModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    function escapeHtml(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    // Expose for immediate or programmatic updates
    window.initStudentProfile = initStudentProfile;

    // Auto-init on load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initStudentProfile);
    } else {
        initStudentProfile();
    }
})();
