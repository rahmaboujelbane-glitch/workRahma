const pubs=[
[2026,"journal","ARDIAL-BERT: Advancing Multidialectal Arabic Named Entity Recognition Through Continual Pretraining","Tahar Alimi, Rahma Boujelbane & Lamia Hadrich Belguith","IEEE Transactions on Artificial Intelligence, 7(4), 1883–1892",""],
[2025,"journal","Resources Building for Sentiment Analysis of Content Disseminated by Tunisian Medias in Social Networks","Emna Fsih, Rahma Boujelbane & Lamia Hadrich Belguith","Language Resources and Evaluation, 59, 51–76",""],
[2025,"journal","A Deep Neural Network Machine Translation Approach from a Low-Resource Language to English","Sameh Kchaou, Rahma Boujelbane & Lamia Hadrich Belguith","Computación y Sistemas, 29(2), 675–685",""],
[2025,"journal","A Prediction Model to Detect Non-Compliant Taxpayers Using a Supervised Machine Learning Approach: Evidence from Tunisia","Aicha Kamoun, Rahma Boujelbane & Saoussen Boujelben","Journal of Business Analytics, 8(2), 116–133",""],
[2023,"journal","Hybrid Pipeline for Building Arabic Tunisian Dialect–Standard Arabic Neural Machine Translation Model from Scratch","Sameh Kchaou, Rahma Boujelbane & Lamia Hadrich Belguith","ACM Transactions on Asian and Low-Resource Language Information Processing, 22(3), Article 85",""],
[2026,"conference","Temporally Grounded Knowledge Base for RAG-Based Medical Video Question Answering in Tunisian Arabic","Manel Chakroun, Amal Mezghani, Rahma Boujelben & Mariem Ellouze","ICALP 2026, Errachidia","",true],
[2026,"conference","Injecting Structured Biomedical Knowledge into Language Models: Continual Pretraining vs. GraphRAG","Jaafer Klila, Sondes Bannour Souihi, Rahma Boujelben, Nasredine Semmar & Lamia Hadrich Belguith","LREC 2026, Palma de Mallorca","https://aclanthology.org/2026.lrec-1.855/",true],
[2026,"conference","Comparative Study of LLM Adaptation Strategies for Pulmonology Diagnostics: Fine-Tuning vs. Retrieval-Augmented Generation (RAG)","Rima Jemni, Rahma Boujelben & Lamia Hadrich Belguith","IEEE WETICE 2026, Paris","https://ieeexplore.ieee.org/document/11772223/",true],
[2026,"conference","Enhancing VAT Non-Compliance Detection in Tunisia","Chaema Dhouib, Rahma Boujelben, Lamia Hadrich Belguith & Silke Hüsing","LPKM 2026, Sousse",""],
[2026,"conference","Explainable AI for Obesity Risk Prediction","Samar Akremi, Rahma Boujelben & Lamia Hadrich Belguith","LPKM 2026, Sousse","",true],
[2026,"conference","Retrieval-Augmented Generation for Clinical Diagnosis in Pulmonology","Rima Jemni, Rahma Boujelben & Lamia Hadrich Belguith","LPKM 2026, Sousse","",true],
[2026,"conference","SAFE-MVQA: A Multimodal Framework for Medical and Dialectal VideoQA","Amal Mezghani, Rahma Boujelben & Mariem Ellouze","LPKM 2026, Sousse","",true],
[2026,"conference","Step-by-Step Reasoning vs. Zero-Shot Inference in Large Language Models","Jaafer Klila, Rahma Boujelben, Nasredine Semmar, Sondes Bannour Souihi & Lamia Hadrich Belguith","LPKM 2026, Sousse",""],
[2025,"conference","Enhancing Large Language Models for Medical Diagnosis in Pulmonology","Rima Jemni, Rahma Boujelben & Lamia Hadrich Belguith","ICIKS 2025, Sousse; Springer LNBIP 577 (2026)","https://doi.org/10.1007/978-3-032-25537-2_2",true],
[2024,"conference","Fine-Tuned Transformers for Translating Multi-Dialect Texts to Modern Standard Arabic","Tahar Alimi, Rahma Boujelben, Wiem Derouich & Lamia Hadrich Belguith","ICSLP 2024, Bangkok · Best Paper Award",""],
[2024,"conference","Opinion Analysis Based on a Sentiment Lexical Ontology and Deep Learning Models: Tunisian Dialect Case","Tahar Alimi, Rahma Boujelben & Lamia Hadrich Belguith","LPKM 2024, Sfax","https://doi.org/10.1007/978-3-031-85067-7_7"],
[2024,"conference","ANLP-RG at StanceEval2024: Comparative Evaluation of Stance, Sentiment and Sarcasm Detection","Amal Mezghani, Rahma Boujelben & Mariem Ellouze","ArabicNLP Workshop @ ACL 2024, Bangkok","https://aclanthology.org/2024.arabicnlp-1.90/"],
[2024,"conference","Assessing BERT Models for Arabic Named Entity Recognition in a Multi-dialectal Context","Bassem Kessentini, Tahar Alimi, Rahma Boujelben & Lamia Hadrich Belguith","LPKM 2024, Sfax","https://doi.org/10.1007/978-3-031-85067-7_19"],
[2024,"conference","BERT-Based Model for Sarcasm Detection in Arabic Texts","Amal Mezghani, Rahma Boujelben & Mariem Ellouze","LPKM 2024, Sfax","https://doi.org/10.1007/978-3-031-85067-7_9"],
[2023,"conference","ANLP-RG at NADI 2023 Shared Task: Machine Translation of Arabic Dialects: A Comparative Study of Transformer Models","Wiem Derouich, Sameh Kchaou & Rahma Boujelben","ArabicNLP Workshop @ ACL 2023, Singapore","https://aclanthology.org/2023.arabicnlp-1.75/"],
[2022,"conference","A Deep Sentiment Analysis of Tunisian Dialect Comments on Multi-Domain Posts in Different Social Media Platforms","Emna Fsih, Rahma Boujelbane & Lamia Hadrich Belguith","ICNLSP 2022, Trento","https://aclanthology.org/2022.icnlsp-1.26/"],
[2022,"conference","Benchmarking Transfer Learning Approaches for Sentiment Analysis of Arabic Dialect","Emna Fsih, Sameh Kchaou, Rahma Boujelben & Lamia Hadrich Belguith","WANLP @ EMNLP 2022, Abu Dhabi","https://aclanthology.org/2022.wanlp-1.44/"],
[2022,"conference","Standardisation of Dialect Comments in Social Networks in View of Sentiment Analysis: Case of Tunisian Dialect","Sameh Kchaou, Rahma Boujelben, Emna Fsih & Lamia Hadrich Belguith","LREC 2022, Marseille","https://aclanthology.org/2022.lrec-1.582/"],
[2022,"conference","Bottom-up Approach to Translate Tunisian Dialect Texts in Social Networks","Sameh Kchaou, Rahma Boujelben & Lamia Hadrich Belguith","IEEE AICCSA 2022, Abu Dhabi","https://doi.org/10.1109/AICCSA56895.2022.10017688"],
[2022,"conference","Neural Machine Translation of Low Resource Languages: Application to Transcriptions of Tunisian Dialect","Emna Abida, Sameh Kchaou & Rahma Boujelben","ISPR 2022, Hammamet","https://doi.org/10.1007/978-3-031-08277-1_20"],
[2020,"conference","Parallel Resources for Tunisian Arabic Dialect Translation","Sameh Kchaou, Rahma Boujelben & Lamia Hadrich Belguith","WANLP @ COLING 2020, online","https://aclanthology.org/2020.wanlp-1.18/"],
[2018,"conference","Tunisian Dialect Resources for Opinion Analysis on Social Media","Emna Fsih, Rahma Boujelbane & Lamia Hadrich Belguith","IEEE JCCO: TICET-ICCA-GECO 2018, Hammamet","https://doi.org/10.1109/ICCA-TICET.2018.8726218"]
];
const dblpRecords={"0": "journals/tai/AlimiBB26", "1": "journals/lre/FsihBB25", "2": "journals/cys/KchaouBB25", "4": "journals/talip/KchaouBB23", "6": "conf/lrec/KlilaSBSB26", "7": "conf/wetice/JemniBB26", "15": "conf/lpkm/AlimiBB24", "16": "conf/wanlp/AmalBE24", "17": "conf/lpkm/KessentiniABB24", "18": "conf/lpkm/MezghaniBE24", "19": "conf/wanlp/DerouichKB23", "20": "conf/icnlsp/FsihBB22", "21": "conf/wanlp/FsihKBB22", "22": "conf/lrec/KchaouBFB22", "23": "conf/aiccsa/KchaouBB22", "24": "conf/ispr/EmnaKB22", "25": "conf/wanlp/KchaouBB20"};
const $=s=>document.querySelector(s);let lang="en",filter="all",expanded=false;
function updatePubs(){
 if(!$("#search")||!$("#pub-list")) return;
 const term=$("#search").value.trim().toLowerCase();
 const matches=pubs.filter(p=>(filter==="all"||(filter==="health"?p[6]:filter===p[1]))&&p.join(" ").toLowerCase().includes(term)).sort((a,b)=>b[0]-a[0]);
 const visible=expanded||term?matches:matches.slice(0,7);
 $("#pub-list").replaceChildren();
 visible.forEach(p=>{
  const item=document.createElement("article");item.className="publication";
  const year=document.createElement("div");year.className="pub-year";year.textContent=p[0];item.append(year);
  const body=document.createElement("div");const h=document.createElement("h3");
  if(p[5]){const link=document.createElement("a");link.href=p[5];link.target="_blank";link.rel="noopener";link.textContent=p[2];h.append(link)}else h.textContent=p[2];
  const author=document.createElement("p");author.textContent=p[3];
  const venue=document.createElement("p");const ital=document.createElement("span");ital.className="venue";ital.textContent=p[4];
  const type=document.createElement("span");type.className="type";type.textContent=p[1]==="journal"?(lang==="en"?"Journal":"Revue"):(lang==="en"?"Conference":"Conférence");
  venue.append(ital,type);
  const record=dblpRecords[pubs.indexOf(p)];
  const dblp=document.createElement("a");dblp.className="pub-dblp";dblp.target="_blank";dblp.rel="noopener";
  dblp.href=record?"https://dblp.org/rec/"+record:"https://dblp.org/search?q="+encodeURIComponent(p[2]);
  dblp.textContent=record?"DBLP":(lang==="fr"?"Rechercher sur DBLP":"Search DBLP");
  venue.append(dblp);
  body.append(h,author,venue);item.append(body);$("#pub-list").append(item);
 });
 $("#pub-count").textContent=lang==="en"?`${matches.length} publication${matches.length===1?"":"s"}`:`${matches.length} publication${matches.length===1?"":"s"}`;
 if(!matches.length){const p=document.createElement("p");p.textContent=lang==="en"?"No matching publications. Try another search.":"Aucune publication correspondante. Essayez un autre terme.";$("#pub-list").append(p)}
 $("#more").hidden=matches.length<=7||!!term;
 $("#more").textContent=expanded?(lang==="en"?"Show fewer publications":"Afficher moins de publications"):(lang==="en"?"Show all publications":"Voir toutes les publications");
}
function setLang(value){lang=value;document.documentElement.lang=lang;
 try{localStorage.setItem("rahma-language",lang)}catch(e){}
 document.querySelectorAll("[data-en][data-fr]").forEach(el=>el.textContent=el.dataset[lang]);
 $("#en").setAttribute("aria-pressed",lang==="en");$("#fr").setAttribute("aria-pressed",lang==="fr");
 if($("#search")){$("#search").placeholder=lang==="en"?"Search publications":"Rechercher une publication";
 $("#search").setAttribute("aria-label",$("#search").placeholder);}
 $("#menu").setAttribute("aria-label",lang==="en"?"Open navigation":"Ouvrir le menu");
 document.title="Rahma Boujelben | "+document.body.dataset[lang==="en"?"titleEn":"titleFr"];updatePubs();
}
$("#en").addEventListener("click",()=>setLang("en"));$("#fr").addEventListener("click",()=>setLang("fr"));
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{filter=btn.dataset.filter;expanded=false;document.querySelectorAll(".filter").forEach(x=>{x.classList.toggle("active",x===btn);x.setAttribute("aria-pressed",x===btn)});updatePubs()}));
$("#search")?.addEventListener("input",()=>updatePubs());$("#more")?.addEventListener("click",()=>{expanded=!expanded;updatePubs()});
$("#menu").addEventListener("click",()=>{const isOpen=$("#nav").classList.toggle("open");$("#menu").setAttribute("aria-expanded",isOpen)});
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>{$("#nav").classList.remove("open");$("#menu").setAttribute("aria-expanded","false")}));
let savedLang="en";try{savedLang=localStorage.getItem("rahma-language")==="fr"?"fr":"en"}catch(e){}
setLang(savedLang);
// Preserve links to sections of the former single-page version.
if(document.body.dataset.page==="home"){
 const legacy={research:"research.html",collaboration:"collaboration.html",publications:"publications.html",supervision:"supervision.html",career:"index.html#bio",contact:"contact.html"};
 const target=legacy[location.hash.slice(1)];
 if(target)location.replace(target);
}
