"use strict";
const formulario=document.querySelector("#quizFormulario");
const questoes=[...document.querySelectorAll(".questaoQuiz")];
const aviso=document.querySelector("#avisoQuiz");
const resultado=document.querySelector("#resultadoQuiz");
const resultadoPontuacao=document.querySelector("#resultadoPontuacao");
const resultadoTitulo=document.querySelector("#resultadoTitulo");
const resultadoMensagem=document.querySelector("#resultadoMensagem");
const botaoRefazer=document.querySelector("#botaoRefazer");
function obterFeedback(p){if(p<=3)return{titulo:"Continue aprendendo!",mensagem:"Revise as práticas sustentáveis apresentadas na página e tente novamente."};if(p<=6)return{titulo:"Bom conhecimento!",mensagem:"Você já compreende conceitos importantes e pode aprofundar ainda mais seus conhecimentos."};if(p<=8)return{titulo:"Muito bom!",mensagem:"Você demonstrou compreender como produção e preservação podem caminhar juntas."};return{titulo:"Especialista em agro sustentável!",mensagem:"Excelente resultado! Você domina as principais práticas apresentadas no projeto."}}
formulario.addEventListener("submit",evento=>{evento.preventDefault();let pontuacao=0,respondidas=0,primeira=null;questoes.forEach(q=>{q.classList.remove("correta","incorreta","naoRespondida");const marcada=q.querySelector("input:checked");if(!marcada){q.classList.add("naoRespondida");primeira??=q;return}respondidas++;if(marcada.value===q.dataset.resposta){pontuacao++;q.classList.add("correta")}else q.classList.add("incorreta")});if(respondidas<questoes.length){aviso.textContent=`Responda às ${questoes.length-respondidas} questão(ões) destacada(s) antes de finalizar.`;resultado.hidden=true;primeira?.scrollIntoView({behavior:"smooth",block:"center"});return}aviso.textContent="";const f=obterFeedback(pontuacao);resultadoPontuacao.textContent=`${pontuacao} de ${questoes.length}`;resultadoTitulo.textContent=f.titulo;resultadoMensagem.textContent=f.mensagem;resultado.hidden=false;resultado.scrollIntoView({behavior:"smooth",block:"center"})});
botaoRefazer.addEventListener("click",()=>{formulario.reset();questoes.forEach(q=>q.classList.remove("correta","incorreta","naoRespondida"));aviso.textContent="";resultado.hidden=true;questoes[0].scrollIntoView({behavior:"smooth",block:"center"})});
