"use strict";
const byId=id=>document.getElementById(id);
const rose=byId("rose");
if(rose){
  const captions=["July, 1958","The red canoe","Mama’s picnic","Just us"];
  const alt=["A couple laughing on a dock in 1958","A red canoe beside the cabin","Sharing watermelon on the steps","The couple on the dock at sunset"];
  const button=byId("play"),range=byId("time");
  let shown=0;
  const update=()=>{
    const t=rose.currentTime;
    const page= t<7.1?0:t<15.1?1:t<23?2:3;
    if(shown!==page){
      shown=page;
      byId("photo").src="assets/p"+page+".jpg";
      byId("photo").alt=alt[page];
      byId("caption").textContent=captions[page];
    }
    range.value=t;
    range.setAttribute("aria-valuetext",Math.floor(t)+" seconds");
    byId("duration").textContent="0:"+String(Math.ceil(Math.max(0,32-t))).padStart(2,"0");
  };
  button.addEventListener("click",async()=>{
    if(!rose.paused){rose.pause();return}
    try{await rose.play()}catch{document.querySelector("details").open=true;button.textContent="!"}
  });
  for(const event of ["play","pause","ended"]){
    rose.addEventListener(event,()=>{
      button.firstElementChild.textContent=rose.paused?"▶":"Ⅱ";
      button.setAttribute("aria-label",rose.paused?"Play example":"Pause example");
    });
  }
  rose.addEventListener("timeupdate",update);
  range.addEventListener("input",()=>{rose.currentTime=Number(range.value);update()});
}
if(byId("new")){
  const questions=[byId("prompt").textContent,"What would I have heard if I’d been standing there?","What happened five minutes later?","What did everyone call you back then?","Which detail in this picture would I miss?"];
  let page=0;
  byId("new").addEventListener("click",()=>{page=(page+1)%questions.length;byId("prompt").textContent=questions[page]});
}
