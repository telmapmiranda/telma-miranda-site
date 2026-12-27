/* Check-up de saúde cerebral: perguntas, respostas e resumos. Tudo fica no dispositivo de quem responde. */
(() => {
  const host = document.querySelector('#checkup-widget-0');
  const root = host.shadowRoot || host.attachShadow({mode:'open'});
  const template = host.querySelector('template');
  if (template) {
    root.append(template.content.cloneNode(true));
    template.remove();
  }
  
{
const F=[
{n:'Tensão arterial',d:'Coração e metabolismo',q:'Sabe como está a sua tensão arterial?',h:'Considere a medição mais recente, em casa, na farmácia ou no médico.',o:[['Normal na última medição (abaixo de 130/80)',0],['Elevada, mas acompanhada ou medicada',1],['Não sei, ou não a meço há mais de um ano',1],['Elevada, sem acompanhamento',2]],
t:['Manter medições regulares e conversar com o médico sobre os valores. A partir dos 40 anos, a Comissão Lancet aponta para uma tensão sistólica de 130 mmHg ou menos. Se não sabe o valor, uma medição na farmácia ou no centro de saúde é um bom ponto de partida.','A tensão arterial elevada na meia-idade está associada a maior risco de declínio cognitivo. Medir com regularidade e falar com o médico de família sobre o tratamento é um passo simples e com impacto no coração e no cérebro.']},
{n:'Colesterol LDL',d:'Coração e metabolismo',q:'Sabe como está o seu colesterol LDL, o chamado mau colesterol?',h:'Considere as análises mais recentes.',o:[['Normal nas últimas análises',0],['Elevado, mas acompanhado ou medicado',1],['Não sei, ou não faço análises há mais de dois anos',1],['Elevado, sem acompanhamento',2]],
t:['Análises periódicas, sobretudo a partir da meia-idade, permitem acompanhar este valor ao longo do tempo e ajustar o que for necessário com o médico.','O colesterol LDL elevado foi acrescentado em 2024 aos fatores associados à demência. Alimentação, atividade física e, quando indicado, medicação ajudam a controlá-lo. Vale a pena falar com o médico.']},
{n:'Diabetes',d:'Coração e metabolismo',q:'Tem diabetes?',h:'',o:[['Não tenho diabetes',0],['Tenho, com acompanhamento e valores controlados',1],['Não sei, nunca avaliei a glicose',1],['Tenho, com controlo difícil ou sem acompanhamento',2]],
t:['Manter o acompanhamento e os valores dentro dos objetivos definidos com a equipa de saúde. Se nunca avaliou a glicose, uma análise de rotina esclarece.','A diabetes com controlo difícil está associada a pior saúde cerebral ao longo do tempo. Um acompanhamento regular e objetivos realistas, definidos com a equipa de saúde, fazem diferença.']},
{n:'Peso',d:'Coração e metabolismo',q:'Como descreveria o seu peso, segundo a última avaliação de saúde?',h:'',o:[['Adequado',0],['Algum excesso de peso',1],['Obesidade, ou perímetro abdominal aumentado',2]],
t:['Manter a atenção à alimentação e ao movimento protege o coração e, por essa via, também o cérebro.','A obesidade na meia-idade está associada a maior risco cognitivo, em parte pelo efeito na tensão arterial e no metabolismo. Mudanças pequenas e sustentadas na alimentação e no movimento contam mais do que dietas rápidas.']},
{n:'Audição',d:'Sentidos',q:'Tem dificuldade em acompanhar conversas, sobretudo em ambientes com ruído?',h:'Inclui situações em que outras pessoas comentam que não ouve bem.',o:[['Não, ouço bem',0],['Sim, e uso aparelho auditivo',1],['Sim, e ainda não fiz avaliação auditiva',2]],
t:['Usar o aparelho auditivo com regularidade e manter revisões periódicas. O uso de aparelho auditivo, quando indicado, está associado a menor risco de declínio cognitivo.','A perda auditiva é um dos fatores com maior peso estimado no relatório. Uma avaliação auditiva é simples e, quando indicado, o aparelho auditivo ajuda a manter a conversa, a participação social e o estímulo cognitivo.']},
{n:'Visão',d:'Sentidos',q:'Como está a sua visão?',h:'',o:[['Vejo bem, ou uso óculos e fui à consulta nos últimos dois anos',0],['Noto alguma dificuldade e a última consulta foi há mais de dois anos',1],['Tenho dificuldade visual por tratar, por exemplo cataratas por operar',2]],
t:['Uma consulta de oftalmologia ou optometria ajuda a confirmar se a correção ainda é a adequada.','A perda de visão não tratada foi acrescentada em 2024 aos fatores de risco. Tratar a causa, como uma cirurgia de cataratas, preserva a leitura, a autonomia e o contacto com o mundo.']},
{n:'Atividade física',d:'Hábitos',q:'Quanto tempo de atividade física moderada faz, em média, por semana?',h:'Caminhar a bom ritmo, nadar, dançar, andar de bicicleta, jardinagem mais exigente.',o:[['150 minutos ou mais',0],['Entre 60 e 150 minutos',1],['Menos de 60 minutos',2]],
t:['Aumentar gradualmente até cerca de 150 minutos semanais e, se possível, juntar exercícios de força duas vezes por semana.','A inatividade física está associada a maior risco de declínio cognitivo. Caminhadas de 10 minutos, várias vezes ao dia, já são um ponto de partida válido. O mais importante é a regularidade.']},
{n:'Tabaco',d:'Hábitos',q:'Qual é a sua relação com o tabaco?',h:'',o:[['Nunca fumei',0],['Deixei de fumar',0],['Fumo ocasionalmente',1],['Fumo diariamente',2]],
t:['Mesmo um consumo ocasional tem impacto vascular. Deixar de fumar está associado a benefícios em qualquer idade.','Deixar de fumar está associado a menor risco de demência, mesmo quando acontece mais tarde na vida. O médico de família e as consultas de cessação tabágica podem apoiar este processo.']},
{n:'Álcool',d:'Hábitos',q:'Quantas bebidas alcoólicas consome, em média?',h:'Uma bebida corresponde a um copo de vinho, uma cerveja pequena ou uma dose de bebida destilada.',o:[['Não bebo, ou até uma por dia',0],['Cerca de duas por dia',1],['Mais de duas por dia, ou episódios frequentes de consumo elevado',2]],
t:['Manter o consumo moderado e reservar vários dias sem álcool ao longo da semana.','O consumo elevado de álcool está associado a alterações cerebrais e a maior risco de demência. Reduzir é benéfico em qualquer fase. Se for difícil fazê-lo, o médico de família pode ajudar.']},
{n:'Aprendizagem',d:'Mente e relações',q:'Que oportunidades teve, e tem hoje, para aprender?',h:'A escolaridade contribui para a reserva cognitiva, que continua a construir-se ao longo da vida.',o:[['Estudei vários anos e mantenho o hábito de aprender',0],['Estudei poucos anos, mas continuo a aprender (leitura, cursos, línguas, música)',1],['Estudei vários anos, mas hoje raramente aprendo algo novo',1],['Estudei poucos anos e hoje raramente aprendo algo novo',2]],
t:['Manter atividades com novidade e desafio progressivo ajuda a continuar a construir reserva cognitiva.','A reserva cognitiva não depende só do passado. Aprender algo novo e com algum desafio, como uma língua, um instrumento ou um curso, é uma forma de a reforçar em qualquer idade.']},
{n:'Humor',d:'Mente e relações',q:'Nas últimas duas semanas, com que frequência se sentiu em baixo ou sem interesse pelas coisas?',h:'',o:[['Raramente ou nunca',0],['Em alguns dias',1],['Na maior parte dos dias',2]],
t:['Cuidar do sono, manter atividades com significado e falar sobre o que se sente ajuda a proteger a saúde mental e cognitiva.','A depressão está associada a maior risco de declínio cognitivo e tem tratamento eficaz. Falar com o médico de família ou com um psicólogo é um passo importante. Se precisar de apoio imediato, o SNS 24 está disponível no 808 24 24 24.']},
{n:'Contacto social',d:'Mente e relações',q:'Com que frequência tem contacto próximo com outras pessoas?',h:'Família, amigos, vizinhos, grupos ou voluntariado.',o:[['Várias vezes por semana',0],['Cerca de uma vez por semana',1],['Raramente, e sinto-me só com frequência',2]],
t:['Manter e, se possível, alargar os contactos regulares. A conversa é uma das formas mais completas de estimulação cognitiva.','O isolamento social está associado a pior desempenho cognitivo. Pequenos compromissos regulares, como um grupo, voluntariado ou um café semanal marcado, ajudam a criar continuidade.']},
{n:'Proteção da cabeça',d:'Proteção e ambiente',q:'Já teve algum traumatismo na cabeça com perda de consciência, ou pratica atividades com risco de pancadas na cabeça?',h:'',o:[['Não',0],['Sim, um episódio no passado',1],['Sim, mais do que um episódio, ou pratico atividades de risco sem proteção',2]],
t:['O passado não se altera, mas a prevenção de novos episódios sim: capacete, cinto de segurança e prevenção de quedas em casa.','Os traumatismos cranianos estão associados a maior risco de demência. Capacete, cinto de segurança e prevenção de quedas são medidas simples. Se teve vários episódios, vale a pena referi-lo ao médico.']},
{n:'Qualidade do ar',d:'Proteção e ambiente',q:'No seu dia a dia, como é a exposição a poluição do ar?',h:'Trânsito intenso, lareira ou fogão a lenha em casa, fumo de tabaco de outras pessoas.',o:[['Baixa',0],['Moderada',1],['Elevada, quase todos os dias',2]],
t:['Arejar a casa e preferir percursos com menos trânsito são gestos simples que reduzem a exposição.','A poluição do ar está associada a maior risco de demência. Arejar a casa, preferir percursos com menos trânsito e evitar fumo dentro de casa são medidas ao alcance de cada pessoa.']}
];
const N=F.length,A=new Array(N).fill(null);let cur=0;
const $=id=>root.getElementById(id);
const COL=['var(--champ)','var(--champL)','var(--wine)'];
function ring(mode,center){
  const cx=150,cy=150,r1=92,r2=140,step=360/N,gap=2.2;
  const pt=(r,a)=>{const t=(a-90)*Math.PI/180;return[(cx+r*Math.cos(t)).toFixed(2),(cy+r*Math.sin(t)).toFixed(2)]};
  let s='';
  for(let i=0;i<N;i++){
    const a0=i*step+gap/2,a1=(i+1)*step-gap/2,[x1,y1]=pt(r2,a0),[x2,y2]=pt(r2,a1),[x3,y3]=pt(r1,a1),[x4,y4]=pt(r1,a0);
    let fill='var(--soft)',stroke='var(--line)';
    if(mode==='intro'){fill=i%3===0?'var(--champ)':i%3===1?'var(--champL)':'color-mix(in srgb,var(--wine) 70%,var(--bg))'}
    else if(A[i]!==null){fill=COL[A[i]]}
    if(mode==='quiz'&&i===cur){stroke='var(--ink)'}
    s+=`<path class="seg" style="animation-delay:${i*45}ms" d="M${x1} ${y1}A${r2} ${r2} 0 0 1 ${x2} ${y2}L${x3} ${y3}A${r1} ${r1} 0 0 0 ${x4} ${y4}Z" fill="${fill}" stroke="${stroke}" stroke-width="${mode==='quiz'&&i===cur?2.5:1}"/>`;
  }
  return `<svg viewBox="0 0 300 300" role="img" aria-label="${center[2]||'Anel dos 14 fatores'}">${s}<text x="150" y="150" text-anchor="middle" font-family="Raleway,Arial,sans-serif" font-weight="800" font-size="46" fill="var(--ink)">${center[0]}</text><text x="150" y="178" text-anchor="middle" font-family="Raleway,Arial,sans-serif" font-weight="600" font-size="14" fill="var(--mute)">${center[1]}</text></svg>`;
}
function show(v){for(const id of['vIntro','vQuiz','vRes'])$(id).hidden=id!==v;requestAnimationFrame(() => { const heading = $(v).querySelector('h1,h2'); heading.tabIndex = -1; heading.focus({preventScroll:true}); host.scrollIntoView({block:'start'}); })}
function renderQ(){
  const f=F[cur];
  $('ringQuiz').innerHTML=ring('quiz',[cur+1,'de '+N,'Pergunta '+(cur+1)+' de '+N]);
  $('count').textContent='Pergunta '+(cur+1)+' de '+N;
  $('dom').textContent=f.d;$('q').textContent=f.q;$('hint').textContent=f.h;$('hint').hidden=!f.h;
  $('opts').innerHTML=f.o.map((o,j)=>`<button class="opt" role="radio" data-j="${j}" aria-checked="${A[cur]!==null&&f.sel===j}">${o[0]}</button>`).join('');
  $('next').disabled=A[cur]===null;$('next').textContent=cur===N-1?'Ver o meu resumo':'Seguinte';
  $('back').style.visibility=cur===0?'hidden':'visible';
}
$('opts').addEventListener('click',e=>{
  const b=e.target.closest('.opt');if(!b)return;
  const j=+b.dataset.j;F[cur].sel=j;A[cur]=F[cur].o[j][1];
  for(const x of $('opts').children)x.setAttribute('aria-checked',x===b);
  $('next').disabled=false;
  $('ringQuiz').innerHTML=ring('quiz',[cur+1,'de '+N,'Pergunta '+(cur+1)+' de '+N]);
});
$('opts').addEventListener('keydown',e=>{
  if(!['ArrowDown','ArrowUp'].includes(e.key))return;e.preventDefault();
  const bs=[...$('opts').children],i=bs.indexOf(root.activeElement);
  bs[(i+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length].focus();
});
$('start').onclick=()=>{cur=0;show('vQuiz');renderQ()};
$('back').onclick=()=>{if(cur>0){cur--;renderQ()}};
$('next').onclick=()=>{if(A[cur]===null)return;if(cur<N-1){cur++;renderQ();$('q').focus({preventScroll:true})}else results()};
$('again').onclick=()=>{A.fill(null);F.forEach(f=>delete f.sel);cur=0;show('vQuiz');renderQ()};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let summary='';
function results(){
  const ok=[],w=[],op=[];
  F.forEach((f,i)=>[ok,w,op][A[i]].push(f));
  $('ringRes').innerHTML=ring('res',[ok.length,'de 14 a seu favor',ok.length+' de 14 fatores a seu favor']);
  $('rTitle').textContent=ok.length===N?'Os 14 fatores estão a seu favor.':(ok.length===1?'1 dos 14 fatores já está a seu favor.':ok.length+' dos 14 fatores já estão a seu favor.');
  let lead;
  if(op.length===0&&w.length===0)lead='Um retrato muito positivo. Manter estes hábitos ao longo dos anos é, em si, uma forma de prevenção.';
  else if(op.length===0)lead='As suas respostas destacam '+(w.length===1?'um aspeto':w.length+' aspetos')+' que vale a pena acompanhar com regularidade.';
  else lead='Cuidar do cérebro faz-se de pequenas escolhas repetidas. Há '+(op.length===1?'uma área':op.length+' áreas')+' com margem para melhorar'+(w.length?' e '+(w.length===1?'uma':w.length)+' a acompanhar':'')+'. Não é preciso mudar tudo de uma vez: escolher uma ou duas já é um bom começo.';
  $('rLead').textContent=lead;
  const card=(f,lv)=>`<div class="item"><div class="tag"><i style="background:${COL[lv]}"></i>${esc(f.d)}</div><h3>${esc(f.n)}</h3><p>${esc(f.t[lv-1])}</p></div>`;
  $('sOpp').hidden=!op.length;$('lOpp').innerHTML=op.map(f=>card(f,2)).join('');
  $('sWatch').hidden=!w.length;$('lWatch').innerHTML=w.map(f=>card(f,1)).join('');
  $('sWatch').style.marginTop=op.length?'':'0';
  $('sOk').hidden=!ok.length;$('lOk').innerHTML=ok.map(f=>`<span class="chip">${esc(f.n)}</span>`).join('');
  summary='Check-up de saúde cerebral | Telma Miranda, Neuropsicologia\n\n'+$('rTitle').textContent+'\n\n'+
    (op.length?'Por onde começar:\n'+op.map(f=>'· '+f.n+': '+f.t[1]).join('\n')+'\n\n':'')+
    (w.length?'A acompanhar:\n'+w.map(f=>'· '+f.n+': '+f.t[0]).join('\n')+'\n\n':'')+
    (ok.length?'Já a seu favor: '+ok.map(f=>f.n).join(', ')+'\n\n':'')+
    'Resumo educativo, não substitui avaliação clínica.\nContacto: telmamirandaneuropsicologa@gmail.com · telmamirandaneuropsicologa.pt';
  setLinks();
  show('vRes');
}
const enc=encodeURIComponent;
function setLinks(){
  const intro='Olá Telma,\n\nGostaria de pedir informações sobre rastreio cognitivo ou avaliação neuropsicológica compreensiva.\n\nNome:\nContacto telefónico (opcional):\nPreferência: presencial no Porto ou online\n';
  const body=intro+($('attach').checked?'\n---\n'+summary+'\n':'');
  $('mail').href='mailto:telmamirandaneuropsicologa@gmail.com?subject='+enc('Pedido de informações (check-up de saúde cerebral)')+'&body='+enc(body);
  $('self').href='mailto:?subject='+enc('O meu check-up de saúde cerebral')+'&body='+enc(summary);
}
$('attach').addEventListener('change',setLinks);
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(summary);$('copy').textContent='Resumo copiado'}catch(e){$('copy').textContent='Não foi possível copiar'}setTimeout(()=>$('copy').textContent='Copiar o resumo',2200)};
const ri=$('ringIntro');ri.classList.add('in');ri.innerHTML=ring('intro',['14','fatores modificáveis','Anel dos 14 fatores modificáveis']);
}

})();
