import{t as e,v as t}from"./script-DKuQtaCG.js";/* empty css              */import{a as n,p as r,r as i,u as a}from"./admin-firebase-config-whKQrvxe.js";var o=t((()=>{a();var e=[],t=`all`,o=document.getElementById(`blogsGrid`),s=document.getElementById(`blogSearchInput`),c=document.querySelectorAll(`.cat-pill`),l=[{id:`aktu-exam-guide-8-5-sgpa`,title:`How to Score 8.5+ SGPA in AKTU B.Tech Examinations: Step-by-Step Blueprint`,category:`AKTU Exam Guides`,readTime:`6 min read`,coverImage:`https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80`,summary:`AKTU semester evaluation demands a smart strategy rather than endless reading. Learn how heading structure, diagrams, Quantum coverage, and PYP analysis guarantee 85%+ score.`,createdAt:{seconds:Math.floor(Date.now()/1e3)-86400},author:{name:`Dushyant Saini`,role:`Founder & Lead Architect`,avatar:`../images/dushyant_profile1.png`}},{id:`btech-cse-placement-roadmap-2026`,title:`Complete 4-Year B.Tech CSE Placement Roadmap (Tier-3 to Product-Based Company)`,category:`Placement Roadmap`,readTime:`8 min read`,coverImage:`https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80`,summary:`Step-by-step master plan covering Data Structures & Algorithms, System Design, Core Subjects (OS, DBMS, CN), and modern Full-Stack projects to secure 12+ LPA off-campus offers.`,createdAt:{seconds:Math.floor(Date.now()/1e3)-172800},author:{name:`WHATIN Team`,role:`Placement Cell`,avatar:`../images/user_w_logo.png`}},{id:`aktu-quantum-vs-handwritten-notes`,title:`AKTU Quantum Series vs Handwritten Notes: Which One Should You Study?`,category:`College Life & Tips`,readTime:`5 min read`,coverImage:`https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80`,summary:`Should you rely solely on Quantums in the last 15 days or study professor notes? Here is an honest comparative analysis of question repeat frequency and concept clarity.`,createdAt:{seconds:Math.floor(Date.now()/1e3)-259200},author:{name:`Neelesh Tiwari`,role:`Co-Architect & Manager`,avatar:`../images/neelesh_image.jpeg`}}];function u(){if(!o)return;let n=(s?.value||``).trim().toLowerCase(),r=e.filter(e=>{let r=t===`all`||(e.category||``).toLowerCase()===t.toLowerCase(),i=!n||(e.title||``).toLowerCase().includes(n)||(e.summary||``).toLowerCase().includes(n)||(e.category||``).toLowerCase().includes(n);return r&&i});if(r.length===0){o.innerHTML=`
                    <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem;">
                        <i class="fas fa-search" style="font-size: 3rem; color: #ec4899; opacity: 0.4; margin-bottom: 1rem;"></i>
                        <h3 style="color: #fff; margin-bottom: 0.5rem;">No matching articles found</h3>
                        <p style="color: var(--text-secondary); max-width: 400px; margin: 0 auto;">Try clearing your search query or selecting another category.</p>
                    </div>
                `;return}function i(e){let t=String(e||``).replace(/[#*`>|_~-]/g,` `).trim().split(/\s+/).filter(Boolean).length;return`${Math.max(1,Math.round(t/200))} min read`}function a(e,t){let n=t===`DicH4ajJ075UeV1hgsxS`?`../images/aktu-sgpa-guide.jpg`:`../images/whatin_3d_emblem.png`;if(!e||typeof e!=`string`)return n;let r=e.trim();return r.startsWith(`data:image/`)||r.startsWith(`../images/`)||r.startsWith(`/images/`)?r:r.startsWith(`https://whatin.in/images/`)?r.replace(`https://whatin.in`,`..`):/\.(png|jpe?g|webp|gif|avif)(\?.*)?$/i.test(r)||/^https:\/\/(images\.unsplash\.com|firebasestorage\.googleapis\.com|res\.cloudinary\.com)\//i.test(r)?r:n}function c(e){return String(e||``).replace(/^#+\s*/gm,``).replace(/[*`]/g,``).replace(/\s+/g,` `).trim()}o.innerHTML=r.map(e=>{let t=e.createdAt?.seconds?new Date(e.createdAt.seconds*1e3).toLocaleDateString(`en-IN`,{day:`numeric`,month:`short`,year:`numeric`}):`Recent`,n=a(e.coverImage,e.id),r=e.author?.avatar||`../images/dushyant_profile1.png`,o=e.author?.name||`WHATIN Team`,s=i(e.content||e.summary||``),l=c(e.summary||``);return`
                    <a href="/article/${encodeURIComponent(e.id)}" class="blog-card">
                        <div class="blog-cover-wrapper">
                            <img src="${n}" alt="${e.title}" class="blog-cover-img" onerror="this.src='../images/whatin_3d_emblem.png'">
                            <span class="blog-category-badge">${e.category||`Guide`}</span>
                        </div>
                        <div class="blog-body">
                            <div class="blog-meta-top">
                                <span><i class="far fa-calendar-alt" style="color: #ec4899;"></i> ${t}</span>
                                <span>•</span>
                                <span><i class="far fa-clock" style="color: #a855f7;"></i> ${s}</span>
                            </div>
                            <h3 class="blog-title">${e.title}</h3>
                            <p class="blog-excerpt">${l}</p>
                            <div class="blog-footer">
                                <div class="author-box">
                                    <img src="${r}" alt="${o}" class="author-avatar" onerror="this.src='../images/user_w_logo.png'">
                                    <span class="author-name">${o}</span>
                                </div>
                                <span class="read-more-link">
                                    Read Article <i class="fas fa-arrow-right"></i>
                                </span>
                            </div>
                        </div>
                    </a>
                `}).join(``)}try{r(i(n,`blogs`),t=>{t.empty?e=l:(e=t.docs.map(e=>({id:e.id,...e.data()})),e.sort((e,t)=>(t.createdAt?.seconds||0)-(e.createdAt?.seconds||0))),u()},t=>{console.warn(`Firestore blogs offline, using fallback:`,t),e=l,u()})}catch{e=l,u()}s&&s.addEventListener(`input`,u),c.forEach(e=>{e.addEventListener(`click`,()=>{c.forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`),t=e.getAttribute(`data-category`),u()})})}));e(),o();