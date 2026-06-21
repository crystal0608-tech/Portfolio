const menuBtn=document.getElementById('menuBtn'), navLinks=document.getElementById('navLinks');
    menuBtn.addEventListener('click',()=>navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')));
    const key='rommelPortfolioViewsAdvanced'; const views=(parseInt(localStorage.getItem(key)||'0',10)+1); localStorage.setItem(key,views); document.getElementById('viewCount').textContent=views.toLocaleString();
    document.getElementById('year').textContent=new Date().getFullYear();
    const revealEls=document.querySelectorAll('.reveal'); const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('active')})},{threshold:.12}); revealEls.forEach(el=>io.observe(el));
    document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target);const subject=encodeURIComponent('Portfolio Contact from '+d.get('name'));const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\n\nMessage:\n${d.get('message')}`);window.location.href=`mailto:rommelpagsuyoin4@gmail.com?subject=${subject}&body=${body}`});
