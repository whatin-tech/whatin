import{getApps as e,initializeApp as t}from"https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js";import{GoogleAuthProvider as n,browserLocalPersistence as r,createUserWithEmailAndPassword as i,getAuth as a,onAuthStateChanged as o,setPersistence as s,signInWithEmailAndPassword as c,signInWithPopup as l,signOut as u}from"https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";import{collection as d,doc as f,getDoc as p,getFirestore as m,limit as h,onSnapshot as g,orderBy as _,query as v,setDoc as y}from"https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js";import{getAnalytics as b}from"https://www.gstatic.com/firebasejs/12.18.0/firebase-analytics.js";var x=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},S=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var C,w,T,E,D,O,k,A=x((()=>{C={BASE_URL:`/`,DEV:!1,MODE:`production`,PROD:!0,SSR:!1,VITE_FIREBASE_API_KEY:`AIzaSyAI-_MmGMULmM0qsZK5SoQ4fOaSREbJStw`,VITE_FIREBASE_APP_ID:`1:773750592727:web:f87f02cc5edad550fccc92`,VITE_FIREBASE_AUTH_DOMAIN:`whatin-98232.firebaseapp.com`,VITE_FIREBASE_MEASUREMENT_ID:`G-5VQBV2928T`,VITE_FIREBASE_MESSAGING_SENDER_ID:`773750592727`,VITE_FIREBASE_PROJECT_ID:`whatin-98232`,VITE_FIREBASE_STORAGE_BUCKET:`whatin-98232.firebasestorage.app`},w={apiKey:C.VITE_GLBAJAJ_FIREBASE_API_KEY||`AIzaSyDjlCzUZtfN02a6IyNTKQWlBvw2QCVTANs`,authDomain:C.VITE_GLBAJAJ_FIREBASE_AUTH_DOMAIN||`gl-bajaj-login-system.firebaseapp.com`,projectId:C.VITE_GLBAJAJ_FIREBASE_PROJECT_ID||`gl-bajaj-login-system`,storageBucket:C.VITE_GLBAJAJ_FIREBASE_STORAGE_BUCKET||`gl-bajaj-login-system.firebasestorage.app`,messagingSenderId:C.VITE_GLBAJAJ_FIREBASE_MESSAGING_SENDER_ID||`948242928018`,appId:C.VITE_GLBAJAJ_FIREBASE_APP_ID||`1:948242928018:web:31d4f8ad070fc2e5c1b14b`,measurementId:C.VITE_GLBAJAJ_FIREBASE_MEASUREMENT_ID||`G-DB2EKL3L87`},T={apiKey:C.VITE_ADMIN_FIREBASE_API_KEY||`AIzaSyAI-_MmGMULmM0qsZK5SoQ4fOaSREbJStw`,authDomain:C.VITE_ADMIN_FIREBASE_AUTH_DOMAIN||`whatin-98232.firebaseapp.com`,projectId:C.VITE_ADMIN_FIREBASE_PROJECT_ID||`whatin-98232`,storageBucket:C.VITE_ADMIN_FIREBASE_STORAGE_BUCKET||`whatin-98232.firebasestorage.app`,messagingSenderId:C.VITE_ADMIN_FIREBASE_MESSAGING_SENDER_ID||`773750592727`,appId:C.VITE_ADMIN_FIREBASE_APP_ID||`1:773750592727:web:f87f02cc5edad550fccc92`},E=e().find(e=>e.name===`[DEFAULT]`)||t(w),D=a(E),O=e().find(e=>e.name===`AdminApp`)||e().find(e=>e.name===`FirestoreApp`)||t(T,`FirestoreApp`),k=m(O);try{b(E)}catch{}s(D,r).catch(e=>{console.error(`Failed to set auth persistence:`,e)})})),j=S((()=>{A(),(function(){function e(){let e=localStorage.getItem(`whatin_gl_user`);if(e){let r=null;try{r=JSON.parse(e)}catch(e){console.error(`Invalid user data in storage:`,e)}r&&r.email&&(t(r),n(r))}try{o(D,e=>{if(e&&e.email){let r=(e.email||``).trim().toLowerCase(),i=null;try{i=JSON.parse(localStorage.getItem(`whatin_gl_user`))}catch{}if(!i||i.email!==r||!i.name){let a=e.displayName||i&&i.name||r.split(`@`)[0],o={uid:e.uid,name:a,email:r,role:`student`,college:r.endsWith(`@glbajajgroup.org`)?`GL Bajaj`:`Student`};localStorage.setItem(`whatin_gl_user`,JSON.stringify(o)),t(o),n(o)}}})}catch(e){console.warn(`onAuthStateChanged setup warning:`,e)}}function t(e){document.querySelectorAll(`nav a[href*="login.html"], nav a[href*="signin.html"], a.admin-link, a.student-logged-in-link`).forEach(t=>{t.href=`javascript:void(0)`,t.removeAttribute(`target`),t.classList.remove(`admin-link`),t.classList.add(`student-logged-in-link`),t.style.display=`inline-flex`,t.style.alignItems=`center`,t.style.color=`#ffffff`,t.style.padding=`0`,t.innerHTML=`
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
                    <span id="navStudentDisplayName" class="nav-student-display-name" style="max-width: 140px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${a(e.name||`Student`)}</span>
                    <i class="fas fa-chevron-down" style="font-size: 0.68rem; opacity: 0.7;"></i>
                </span>
            `;let n=t.cloneNode(!0);t.parentNode&&t.parentNode.replaceChild(n,t),n.addEventListener(`click`,e=>{e.preventDefault(),r()})})}function n(e){if(document.getElementById(`studentProfileModal`))return;let t=document.createElement(`div`);t.id=`studentProfileModal`,t.className=`student-modal-backdrop`,t.style.cssText=`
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
        `,t.innerHTML=`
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
                            <input type="text" value="${a(e.email)}" readonly disabled style="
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
                            <input type="text" id="spNameInput" value="${a(e.name||``)}" placeholder="Enter your full name" style="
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
        `,document.body.appendChild(t);let n=document.getElementById(`spModalCloseBtn`),r=document.getElementById(`spProfileForm`),o=document.getElementById(`spBtnLogout`),s=document.getElementById(`spNameInput`),c=document.getElementById(`spModalAlert`),l=document.getElementById(`spBtnSave`);n.addEventListener(`click`,i),t.addEventListener(`click`,e=>{e.target===t&&i()}),r.addEventListener(`submit`,async t=>{t.preventDefault();let n=s.value.trim();if(!n){d(`Please enter a valid name.`,`error`);return}l.disabled=!0,l.innerHTML=`<i class="fas fa-spinner fa-spin"></i> Saving...`;try{if(e.name=n,localStorage.setItem(`whatin_gl_user`,JSON.stringify(e)),e.uid)try{let t=f(k,`gl_users`,e.uid);await y(t,{name:n,updatedAt:new Date},{merge:!0})}catch(e){console.warn(`Could not sync name to Firestore immediately:`,e)}document.querySelectorAll(`#navStudentDisplayName, .nav-student-display-name`).forEach(e=>e.textContent=n),d(`🎉 Name updated successfully!`,`success`),setTimeout(()=>{i()},1200)}catch(e){console.error(`Profile Update Error:`,e),d(e.message||`Failed to update profile.`,`error`)}finally{l.disabled=!1,l.innerHTML=`<i class="fas fa-save"></i> Save Changes`}}),o.addEventListener(`click`,async()=>{if(confirm(`Are you sure you want to log out of your student account?`)){o.disabled=!0,o.innerHTML=`<i class="fas fa-spinner fa-spin"></i> Logging out...`;try{localStorage.removeItem(`whatin_gl_user`),await u(D)}catch(e){console.warn(`SignOut error:`,e)}window.location.reload()}});function d(e,t){c.style.display=`block`,t===`error`?(c.style.background=`rgba(239, 68, 68, 0.15)`,c.style.border=`1px solid rgba(239, 68, 68, 0.4)`,c.style.color=`#fca5a5`):(c.style.background=`rgba(74, 222, 128, 0.15)`,c.style.border=`1px solid rgba(74, 222, 128, 0.4)`,c.style.color=`#86efac`),c.textContent=e}}function r(){let e=document.getElementById(`studentProfileModal`);e&&(e.style.display=`flex`)}function i(){let e=document.getElementById(`studentProfileModal`);e&&(e.style.display=`none`)}function a(e){return e?String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#039;`):``}window.initStudentProfile=e,document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,e):e()})()})),M=S((()=>{j(),document.addEventListener(`DOMContentLoaded`,()=>{let e=document.getElementById(`mobile-menu-btn`),t=document.querySelector(`nav`),n=document.querySelectorAll(`nav a`);e&&e.addEventListener(`click`,()=>{t.classList.toggle(`active`);let n=e.querySelector(`i`);t.classList.contains(`active`)?(n.classList.remove(`fa-bars`),n.classList.add(`fa-times`)):(n.classList.remove(`fa-times`),n.classList.add(`fa-bars`))}),n.forEach(n=>{n.addEventListener(`click`,()=>{t.classList.remove(`active`);let n=e.querySelector(`i`);n&&(n.classList.remove(`fa-times`),n.classList.add(`fa-bars`))})}),document.querySelectorAll(`a[href^="#"]`).forEach(e=>{e.addEventListener(`click`,function(e){let t=this.getAttribute(`href`);if(t!==`#`&&t.startsWith(`#`)){e.preventDefault();let n=document.querySelector(t);if(n){let e=n.getBoundingClientRect().top+window.pageYOffset-100;window.scrollTo({top:e,behavior:`smooth`})}}})});let r=document.getElementById(`bgCanvas`);if(r){let e=r.getContext(`2d`),t;r.width=window.innerWidth,r.height=window.innerHeight;class n{constructor(e,t,n,r,i,a){this.x=e,this.y=t,this.directionX=n,this.directionY=r,this.size=i,this.color=a}draw(){e.beginPath(),e.arc(this.x,this.y,this.size,0,Math.PI*2,!1),e.fillStyle=this.color,e.fill()}update(){(this.x>r.width||this.x<0)&&(this.directionX=-this.directionX),(this.y>r.height||this.y<0)&&(this.directionY=-this.directionY),this.x+=this.directionX,this.y+=this.directionY,this.draw()}}function i(){t=[];let e=r.height*r.width/1e4;for(let r=0;r<e;r++){let e=Math.random()*2+.5,r=Math.random()*(innerWidth-e*2-e*2)+e*2,i=Math.random()*(innerHeight-e*2-e*2)+e*2,a=Math.random()*.3-.15,o=Math.random()*.3-.15;t.push(new n(r,i,a,o,e,`rgba(255, 255, 255, 0.3)`))}}function a(){requestAnimationFrame(a),e.clearRect(0,0,innerWidth,innerHeight);for(let e=0;e<t.length;e++)t[e].update();o()}function o(){let n=1;for(let i=0;i<t.length;i++)for(let a=i;a<t.length;a++){let o=(t[i].x-t[a].x)*(t[i].x-t[a].x)+(t[i].y-t[a].y)*(t[i].y-t[a].y);o<r.width/8*(r.height/8)&&(n=1-o/25e3,e.strokeStyle=`rgba(255, 255, 255, ${n*.15})`,e.lineWidth=1,e.beginPath(),e.moveTo(t[i].x,t[i].y),e.lineTo(t[a].x,t[a].y),e.stroke())}}window.addEventListener(`resize`,()=>{r.width=innerWidth,r.height=innerHeight,i()}),i(),a()}let i=document.querySelectorAll(`.faq-item`);i.forEach(e=>{e.addEventListener(`click`,()=>{let t=e.classList.contains(`active`);i.forEach(e=>{e.classList.remove(`active`)}),t||e.classList.add(`active`),!window.location.pathname.includes(`login.html`)&&window.location.pathname.includes(`admin.html`)})}),document.querySelectorAll(`a, button, .card, .guide-card, .project-card`).forEach(e=>{e.addEventListener(`click`,e=>{window.location.pathname.includes(`login.html`)||window.location.pathname.includes(`admin.html`)})});let a=!1;document.body.addEventListener(`click`,()=>{window.location.pathname.includes(`login.html`)||window.location.pathname.includes(`admin.html`)||a||(a=!0,setTimeout(()=>{a=!1},18e4))}),document.querySelectorAll(`.year-tab`).forEach(e=>{e.addEventListener(`click`,()=>{window.location.pathname.includes(`login.html`)||window.location.pathname.includes(`admin.html`)})});function o(){[].forEach(e=>{let t=document.createElement(`script`);t.src=e.src,e.zone&&(t.dataset.zone=e.zone),e.async&&(t.async=!0),e[`data-cfasync`]&&t.setAttribute(`data-cfasync`,e[`data-cfasync`]),document.head.appendChild(t)})}setTimeout(o,2e3);let s=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&e.target.classList.add(`fired`)})},{threshold:.1}),c=()=>{document.querySelectorAll(`.pop-in, .pop-left, .pop-right, .pop-scale, .pop-flip, .pop-word, .pop-num`).forEach(e=>{!e.classList.contains(`fired`)&&!e.dataset.observed&&(s.observe(e),e.dataset.observed=`true`)})};c(),new MutationObserver(e=>{let t=!1;e.forEach(e=>{e.addedNodes.length&&(t=!0)}),t&&c()}).observe(document.body,{childList:!0,subtree:!0})}),document.addEventListener(`DOMContentLoaded`,()=>{let e=document.getElementById(`hero-carousel-dots`),t=document.querySelectorAll(`.carousel-slide`);if(t.length>0&&e){let n=e.querySelectorAll(`.dot`),r=0;function i(e){t.forEach(e=>e.classList.remove(`active-slide`)),t[e]&&t[e].classList.add(`active-slide`),r=e,n.forEach((t,n)=>{n===e?t.classList.add(`active`):t.classList.remove(`active`)})}setInterval(()=>{i((r+1)%t.length)},3e4),n.forEach((e,t)=>{e.addEventListener(`click`,()=>{i(t)})})}})}));export{u as _,i as a,p as c,g as d,_ as f,l as g,c as h,d as i,A as l,y as m,n,k as o,v as p,D as r,f as s,M as t,h as u,S as v,x as y};