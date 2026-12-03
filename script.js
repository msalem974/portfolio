const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const EMAIL='msalem0706@gmail.com';
const root=document.documentElement;
$('#theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}};
$('#burger').onclick=()=>$('#links').classList.toggle('open');
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);
  e.target.querySelectorAll('[data-w]').forEach(b=>b.style.width=b.dataset.w+'%');
}),{threshold:.1});
$$('.rv').forEach(el=>io.observe(el));
$$('[data-count]').forEach(el=>{
  const to=+el.dataset.count,d=+(el.dataset.dec||0),t0=performance.now();
  (function f(t){const p=Math.min((t-t0)/1100,1);el.textContent=(to*(1-Math.pow(1-p,3))).toFixed(d);if(p<1)requestAnimationFrame(f)})(t0);
});
const tb=$('#tbody');
if(tb){
  const ti=$('#tin');
  const cmds={
    help:'Available commands:\n  whoami      profile summary\n  skills      technical toolbox\n  education   studies & awards\n  experience  work history\n  contact     how to reach me\n  clear       clear the screen',
    whoami:'Mohammed Waleed Salem\nDigital Technology & Design student, Doha, Qatar.\nFocus: cloud computing, cybersecurity and AI.',
    skills:'Programming : Python, JavaScript, HTML/CSS, PHP, MySQL\nAI & Cloud  : Machine Learning, Google Cloud (Apigee)\nDesign      : Photoshop, Illustrator, Animate, Figma\nOffice      : Word, Excel, PowerPoint, Access',
    education:'B.Sc. Digital Technology & Design, Arkansas State University (Doha)\n10/2023 - 12/2026 (expected) | GPA 3.95\nConcentrations: Cloud Computing & Cybersecurity Design; AI\nChancellor\'s List: Spring 2024 - Fall 2024',
    experience:'09/2025  Student Ambassador, Qatar Science & Technology Park\n03/2025  IT Intern, Qatar Airways (AMOS Project, Apigee)\n09/2024  Student Affairs Intern, GSI - ASU\n05/2024  IT Intern, GSI - ASU (HTML, CSS, PHP, MySQL)',
    contact:'Email   : '+EMAIL+'\nLocation: Doha, Qatar',
    sudo:'Permission denied.',
    ls:'index  about  skills  experience  achievements  cv  terminal  contact'
  };
  const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const out=h=>{tb.insertAdjacentHTML('beforeend',h);tb.scrollTop=tb.scrollHeight};
  function run(c){
    c=c.trim().toLowerCase();if(!c)return;
    out(`<div><span class="p">$ </span>${esc(c)}</div>`);
    if(c==='clear'){tb.innerHTML='';return}
    out(`<div class="o">${esc(cmds[c]||cmds[c.split(' ')[0]]||"command not found: "+c+" (try 'help')")}</div>`);
  }
  out('<div class="h">Type \'help\' to see available commands.</div>');
  $('#tform').addEventListener('submit',e=>{e.preventDefault();run(ti.value);ti.value=''});
  $$('.hints button').forEach(b=>b.onclick=()=>run(b.textContent));
}
if($('#copy')){
  $('#copy').onclick=async()=>{
    try{await navigator.clipboard.writeText(EMAIL);$('#copyNote').textContent='Email copied to clipboard.'}
    catch(e){$('#copyNote').textContent='Copy is blocked here. Please select the address above.'}
  };
  $('#cform').addEventListener('submit',e=>{
    e.preventDefault();
    const u='mailto:'+EMAIL+'?subject='+encodeURIComponent('Message from '+$('#nm').value)+'&body='+encodeURIComponent($('#ms').value);
    $('#fnote').innerHTML='Your email app should open. If not, <a href="'+u+'" style="text-decoration:underline">click here</a> or write to '+EMAIL+'.';
    try{location.href=u}catch(err){}
  });
}
$('#yr').textContent=new Date().getFullYear();
