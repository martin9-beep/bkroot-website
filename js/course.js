(() => {
 const data=window.BKROOT_DEFAULT_DATA;
 const params=new URLSearchParams(location.search), id=params.get("id");
 const course=data.courses.find(c=>c.id===id);
 const $=s=>document.querySelector(s);
 const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 $("#year").textContent=new Date().getFullYear();
 if(!course){$("#coursePage").innerHTML='<section class="section wrap"><h1>Course not found</h1><p>This course may have been removed or the link may be incorrect.</p><a class="btn btn-primary" href="index.html#courses">Browse all courses</a></section>';return}
 document.title=course.name+" | BKroot AI Software Solutions";
 $("#courseTag").textContent=course.tag||"BKROOT LEARNING PROGRAM";
 $("#courseName").textContent=course.name;
 $("#courseDescription").textContent=course.description;
 $("#courseMeta").innerHTML=[["Duration",course.duration],["Sessions",course.sessions],["Class length",course.classLength||"To be confirmed"]].map(x=>`<span class="meta-pill">${esc(x[0])}<b>${esc(x[1])}</b></span>`).join("");
 $("#sideFee").textContent=course.fee;
 $("#sidebarFacts").innerHTML=[["Duration",course.duration],["Sessions",course.sessions],["Class length",course.classLength||"To be confirmed"],["Learning format","Confirm with BKroot"]].map(x=>`<div><span>${esc(x[0])}</span><b>${esc(x[1])}</b></div>`).join("");
 const modules=course.modules||[];
 $("#syllabusList").innerHTML=modules.length?modules.map((m,i)=>{const parts=m.split("—");const heading=parts[0].trim();const detail=parts.slice(1).join("—").trim();const topics=detail?detail.split(/,\s*/):[];return `<details class="syllabus-item" ${i===0?"open":""}><summary><span>Module ${String(i+1).padStart(2,"0")} · ${esc(heading)}</span></summary><div class="module-content">${detail?`<p>${esc(detail)}</p>`:"<p>Module overview to be confirmed with BKroot.</p>"}${topics.length>1?`<ul>${topics.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`:""}</div></details>`}).join(""):'<p>Syllabus details will be announced.</p>';
 const outcomes=course.id==="python"?["Write Python programs using core language features","Work with collections, functions and modules","Apply OOP, files and exception handling","Create introductory practical projects"]:course.id==="core-java"?["Understand Java syntax and program flow","Apply object-oriented programming principles","Use arrays, strings, exceptions and collections","Build confidence through coding exercises"]:course.id==="advanced-java"?["Use collections, generics and modern Java features","Work with JDBC and relational databases","Understand servlet, JSP and MVC concepts","Build a database-backed Java application"]:["Explain key Generative AI and LLM concepts","Create and refine prompts for common tasks","Connect applications to LLM APIs","Understand embeddings, RAG, agents and tool calling"];
 $("#outcomes").innerHTML=outcomes.map((x,i)=>`<div class="outcome-card"><b>0${i+1}</b>${esc(x)}</div>`).join("");
 const next=course.id==="python"?"SQL, DSA, FastAPI, testing, Docker and portfolio projects.":course.id==="core-java"?"Advanced Java, SQL, Spring Boot, REST APIs, React and testing.":course.id==="advanced-java"?"Spring Boot, JPA, Spring Security, microservices concepts and deployment.":"Python depth, APIs, databases, RAG evaluation, deployment and security.";
 $("#nextSteps").innerHTML=`<p>${esc(next)}</p><p>Choose a focused next step, practise consistently and build projects that demonstrate your skills.</p>`;
 $("#enquireButton").href="#courseEnquiry";
 $("#courseEnquiryForm").onsubmit=async e=>{e.preventDefault();const form=e.currentTarget,btn=form.querySelector('button[type=submit]'),hint=form.querySelector('.form-hint');btn.disabled=true;btn.textContent='Sending…';const payload=Object.fromEntries(new FormData(form).entries());payload.course=course.name;payload._subject='BKroot course enquiry: '+course.name;payload._template='table';payload._captcha='false';payload._replyto=payload.email;try{const r=await fetch('https://formsubmit.co/ajax/martin9gabrial@gmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload)});const out=await r.json();if(!r.ok||!out.success)throw new Error(out.message||'Unable to send');hint.textContent='Your course enquiry has been sent to BKroot.';form.reset();}catch(err){hint.textContent='Unable to send right now. Please call +91 62638 33027 or email martin9gabrial@gmail.com.';}finally{btn.disabled=false;btn.textContent='Send course enquiry ↗';}};
})();