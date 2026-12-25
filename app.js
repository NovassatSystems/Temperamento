
'use strict';

const TYPES = ['S','C','M','F'];
const LENGTHS = [10,20,30,40,50];
const STORAGE_KEY = 'essencia-temperamentos-v1';

const BY_ID = Object.fromEntries(QUESTIONS.map(q=>[q.id,q]));
const CAT = Object.fromEntries(CATEGORIES.map(c=>[c.id,c]));

const icons = {
 briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2"/>',
 home:'<path d="m3 10 9-7 9 7v10H3zM9 20v-7h6v7"/>',
 church:'<path d="M12 2v6M9 5h6M5 13l7-6 7 6v8H5zM9 21v-6h6v6"/>',
 people:'<circle cx="9" cy="7" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 4a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="m15 9-2 4-4 2 2-4z"/>'
};

function svgIcon(name) {
  return '<span class="category-icon"><svg viewBox="0 0 24 24" aria-hidden="true">'+icons[name]+'</svg></span>';
}

// EMBARALHAMENTO

function shuffle(arr, random = Math.random) {
  const a = arr.slice();

  for(let i = a.length-1; i > 0; i--) {
    const j = Math.floor(random()*(i+1));
    [a[i], a[j]] = [a[j], a[i]];
  }

  return a;
}

// NOVO TESTE

function makeSession(total, name = '') {
  if(!LENGTHS.includes(total)) {
    throw new Error('Quantidade inválida');
  }

  // Mesma quantidade de perguntas de cada área.
  const selected = CATEGORIES.flatMap(c =>
    shuffle(QUESTIONS.filter(q => q.category === c.id))
      .slice(0,total/5)
  );

  return {
    version: 1,
    stage: 'quiz',
    name: name.trim().slice(0,80),
    total,
    items: shuffle(selected).map(q => ({
      id: q.id,
      order: shuffle(TYPES)
    })),
    answers: {},
    index: 0,
    startedAt: new Date().toISOString(),
    completedAt: null
  };
}

function isValid(s) {
  if(
    !s ||
    s.version !== 1 ||
    !['quiz','result'].includes(s.stage) ||
    typeof s.name !== 'string' ||
    !LENGTHS.includes(s.total) ||
    !Array.isArray(s.items) ||
    s.items.length !== s.total ||
    !Number.isInteger(s.index) ||
    s.index < 0 ||
    s.index >= s.total ||
    !s.answers ||
    typeof s.answers !== 'object'
  ) return false;

  const seen = new Set();

  for(const item of s.items) {
    if(
      !item ||
      !BY_ID[item.id] ||
      seen.has(item.id) ||
      !Array.isArray(item.order) ||
      item.order.length !== 4 ||
      new Set(item.order).size !== 4 ||
      !item.order.every(x => TYPES.includes(x))
    ) return false;

    seen.add(item.id);
  }

  if(Object.keys(s.answers).some(id =>
    !seen.has(id) || !TYPES.includes(s.answers[id])
  )) return false;

  return s.stage !== 'result' ||
    Object.keys(s.answers).length === s.total;
}

// CÁLCULOS

function calculate(s) {
  const counts = {S:0,C:0,M:0,F:0};

  const contexts = Object.fromEntries(
    CATEGORIES.map(c => [c.id,{S:0,C:0,M:0,F:0}])
  );

  for(const item of s.items) {
    const ans = s.answers[item.id];

    if(TYPES.includes(ans)) {
      counts[ans]++;
      contexts[BY_ID[item.id].category][ans]++;
    }
  }

  const total = Object.values(counts).reduce((a,b)=>a+b,0);

  // Garante que os percentuais inteiros totalizem 100%.
  const percentages = Object.fromEntries(
    TYPES.map(t => [
      t,
      total ? Math.floor(counts[t]*100/total) : 0
    ])
  );

  if(total) {
    const rankedRemainders = [...TYPES].sort(
      (a,b) => (counts[b]*100%total)-(counts[a]*100%total)
    );

    let remain = 100 -
      Object.values(percentages).reduce((a,b)=>a+b,0);

    for(let i=0; i<remain; i++) {
      percentages[rankedRemainders[i]]++;
    }
  }

  const ranked = [...TYPES].sort((a,b)=>counts[b]-counts[a]);

  const main = ranked.filter(
    t => counts[t] === counts[ranked[0]]
  );

  const next = ranked.filter(
    t => !main.includes(t) &&
    counts[t] === counts[ranked[main.length]] &&
    counts[t] > 0
  );

  // Aportes clássicos.
  const hot = total
    ? Math.round((counts.S+counts.C)*100/total)
    : 0;

  const dry = total
    ? Math.round((counts.C+counts.M)*100/total)
    : 0;

  return {
    counts,
    contexts,
    total,
    percentages,
    ranked,
    main,
    next,
    hot,
    cold: total ? 100-hot : 0,
    dry,
    wet: total ? 100-dry : 0
  };
}

// ARMAZENAMENTO LOCAL

let storageOk = true;

function read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if(!raw) return null;

    const x = JSON.parse(raw);
    return isValid(x) ? x : null;

  } catch(e) {
    storageOk = false;
    return null;
  }
}

function persist() {
  try {
    if(session) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(session)
      );
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }

    storageOk = true;

  } catch(e) {
    storageOk = false;
  }
}

let session = read();
let lengthSelection = 10;
let toastTimer;

const app = document.getElementById('app');
const resetTop = document.getElementById('resetTop');
const dialog = document.getElementById('resetDialog');

const escapeHtml = s => String(s).replace(
  /[&<>"']/g,
  m => ({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#39;'
  }[m])
);

const names = ids =>
  ids.map(t=>TEMPERAMENTOS[t].name).join(' e ');

function notice() {
  return storageOk ? '' :
    '<p class="notice">O navegador bloqueou o armazenamento. Este teste funciona, mas poderá ser perdido ao fechar a página.</p>';
}

function toast(message) {
  const el = document.getElementById('toast');

  el.textContent = message;
  el.classList.add('show');

  clearTimeout(toastTimer);

  toastTimer = setTimeout(
    ()=>el.classList.remove('show'),
    3500
  );
}

function scrollTop() {
  window.scrollTo({top:0,behavior:'instant'});
}

function siteUrl() {
  if(location.protocol === 'file:') return '';

  return location.origin + location.pathname;
}

// COMPARTILHAMENTO

async function share(text, includeUrl) {
  const link = includeUrl ? siteUrl() : '';

  if(!text && !link) {
    toast('Publique o site no GitHub Pages para compartilhar seu endereço.');
    return;
  }

  const combined = [text,link].filter(Boolean).join('\n\n');

  try {
    if(navigator.share) {
      await navigator.share({
        title:'Essência · Teste de temperamentos',
        ...(text ? {text} : {}),
        ...(link ? {url:link} : {})
      });
      return;
    }
  } catch(e) {
    if(e.name === 'AbortError') return;
  }

  try {
    await navigator.clipboard.writeText(combined);
    toast('Copiado! Você pode enviar pelo WhatsApp.');

  } catch {
    const input = document.createElement('textarea');

    input.value = combined;
    input.setAttribute('readonly','');
    input.style.position = 'fixed';
    input.style.opacity = '0';

    document.body.append(input);
    input.select();

    let copied = false;

    try {
      copied = document.execCommand('copy');
    } catch {}

    input.remove();

    if(copied) {
      toast('Copiado!');
    } else {
      window.prompt('Copie o conteúdo abaixo:',combined);
    }
  }
}

// TELA INICIAL

function renderSetup() {
  resetTop.classList.add('hidden');

  app.innerHTML = `
    <section class="intro">

      <div class="intro-content">
        <p class="eyebrow">Autoconhecimento</p>
        <h1>Conheça seu jeito de ser.</h1>
        <p class="lead">
          Descubra suas tendências nos quatro temperamentos clássicos por meio de situações reais do dia a dia.
        </p>
      </div>

      <div class="intro-graphic" aria-hidden="true">
        <div class="element s">
          <span class="symbol">☀</span>
          <b>Sanguíneo</b>
        </div>

        <div class="element c">
          <span class="symbol">♨</span>
          <b>Colérico</b>
        </div>

        <div class="element m">
          <span class="symbol">◆</span>
          <b>Melancólico</b>
        </div>

        <div class="element f">
          <span class="symbol">≈</span>
          <b>Fleumático</b>
        </div>
      </div>

    </section>

    <div class="setup-grid">

      <section class="card">
        <h2 class="section-title">Iniciar teste</h2>
        <p class="small">Não há respostas certas ou erradas.</p>

        <form id="startForm">

          <label class="form-label" for="name">
            Seu nome <span class="small">(opcional)</span>
          </label>

          <input
            class="name-input"
            id="name"
            maxlength="80"
            autocomplete="given-name"
            placeholder="Como podemos chamar você?"
          >

          <label class="form-label" id="lengthLabel">
            Quantidade de perguntas
          </label>

          <div class="choice-row" role="group" aria-labelledby="lengthLabel">

            ${LENGTHS.map(n=>`
              <button
                class="length"
                type="button"
                data-total="${n}"
                aria-pressed="${n===lengthSelection}"
              >
                ${n}
              </button>
            `).join('')}

          </div>

          <p class="estimate" id="estimate"></p>

          <button class="primary wide" type="submit">
            Começar meu teste
          </button>

        </form>

        <div class="privacy">
          <span aria-hidden="true">✓</span>
          <span>
            Seu progresso fica salvo neste dispositivo, sem cadastro.
            Você pode voltar depois ou reiniciar.
          </span>
        </div>

        ${notice()}

      </section>

      <section class="card">
        <h3>O que você vai encontrar</h3>

        <ul class="category-list">
          ${CATEGORIES.map(c=>`
            <li>${svgIcon(c.icon)}${c.label}</li>
          `).join('')}
        </ul>

        <p class="small" style="margin-top:17px">
          As perguntas e alternativas são embaralhadas a cada novo teste.
          Todas as áreas são contempladas.
        </p>
      </section>

    </div>

    <p class="disclaimer">
      Este teste é uma ferramenta informal de reflexão inspirada na teoria
      clássica dos quatro temperamentos, não um diagnóstico nem um
      instrumento psicológico validado.
    </p>
  `;

  const estimate = () => {
    const n = lengthSelection;

    document.getElementById('estimate').textContent =
      n===10
        ? 'Teste rápido · cerca de 2–3 minutos'
        : n===50
          ? 'Teste completo · cerca de 10–15 minutos'
          : `Cerca de ${Math.round(n*.2)}–${Math.round(n*.3)} minutos`;
  };

  estimate();

  app.querySelectorAll('[data-total]').forEach(b =>
    b.addEventListener('click',()=>{
      lengthSelection = Number(b.dataset.total);

      app.querySelectorAll('[data-total]').forEach(x =>
        x.setAttribute('aria-pressed',String(x===b))
      );

      estimate();
    })
  );

  document.getElementById('startForm')
    .addEventListener('submit',e=>{
      e.preventDefault();

      session = makeSession(
        lengthSelection,
        document.getElementById('name').value
      );

      persist();
      render();
      scrollTop();
    });
}

// TELA DE PERGUNTAS

function renderQuiz(focus = false) {
  resetTop.classList.remove('hidden');

  const item = session.items[session.index];
  const q = BY_ID[item.id];
  const c = CAT[q.category];
  const count = Object.keys(session.answers).length;
  const pct = Math.round(count/session.total*100);
  const current = session.answers[item.id];

  app.innerHTML = `

    <section class="test-wrap">

      <div class="progress-head">
        <strong>Questão ${session.index+1} de ${session.total}</strong>
        <span class="small">${count} respondidas · ${pct}%</span>
      </div>

      <div
        class="bar-bg"
        role="progressbar"
        aria-label="Progresso"
        aria-valuemin="0"
        aria-valuemax="${session.total}"
        aria-valuenow="${count}"
      >
        <div class="bar-fill" style="width:${pct}%"></div>
      </div>

      <div class="card test-card">

        <div class="question-category">
          ${svgIcon(c.icon)}${c.label}
        </div>

        <h2 class="question-title" id="questionHeading" tabindex="-1">
          ${q.prompt}
        </h2>

        <p class="prompt">
          Escolha o comportamento que mais se parece com você.
        </p>

        <fieldset class="answers" aria-labelledby="questionHeading">

          ${item.order.map(t=>`
            <label class="answer">
              <input
                type="radio"
                name="answer"
                value="${t}"
                ${current===t?'checked':''}
              >
              <span>${q.options[t]}</span>
            </label>
          `).join('')}

        </fieldset>

        <div class="navigation">

          <button
            class="secondary"
            id="prev"
            ${session.index===0?'disabled':''}
          >
            Voltar
          </button>

          <button
            class="primary"
            id="next"
            ${current?'':'disabled'}
          >
            ${session.index===session.total-1
              ?'Ver resultado'
              :'Próxima pergunta'}
          </button>

        </div>

        <p class="save-status" id="saveStatus">
          ${storageOk
            ?'Progresso salvo automaticamente.'
            :'Armazenamento indisponível.'}
        </p>

        ${notice()}

      </div>

      <details class="review">

        <summary>Revisar questões (${count}/${session.total})</summary>

        <div class="review-grid">

          ${session.items.map((it,i)=>`
            <button
              class="review-btn
                ${session.answers[it.id]?'answered':''}
                ${i===session.index?'current':''}"
              data-go="${i}"
              aria-label="Questão ${i+1}, ${session.answers[it.id]?'respondida':'não respondida'}"
              ${i===session.index?'aria-current="step"':''}
            >
              ${i+1}
            </button>
          `).join('')}

        </div>

      </details>

    </section>
  `;

  if(focus) {
    document.getElementById('questionHeading')
      .focus({preventScroll:true});
  }

  app.querySelectorAll('input[name=answer]').forEach(el =>
    el.addEventListener('change',()=>{

      session.answers[item.id] = el.value;

      persist();

      document.getElementById('next').disabled = false;

      const done = Object.keys(session.answers).length;
      const fill = Math.round(done/session.total*100);

      document.querySelector('.progress-head .small')
        .textContent = `${done} respondidas · ${fill}%`;

      document.querySelector('.bar-bg')
        .setAttribute('aria-valuenow',done);

      document.querySelector('.bar-fill')
        .style.width = fill+'%';

      document.querySelector('.review summary')
        .textContent = `Revisar questões (${done}/${session.total})`;

      const btn = app.querySelector(
        `[data-go="${session.index}"]`
      );

      btn.classList.add('answered');

      btn.setAttribute(
        'aria-label',
        `Questão ${session.index+1}, respondida`
      );

      document.getElementById('saveStatus').textContent =
        storageOk
          ?'Progresso salvo automaticamente.'
          :'Armazenamento indisponível.';
    })
  );

  const goto = i => {
    session.index = i;
    persist();
    renderQuiz(true);
    scrollTop();
  };

  document.getElementById('prev')
    .addEventListener('click',()=>goto(session.index-1));

  app.querySelectorAll('[data-go]').forEach(b =>
    b.addEventListener('click',()=>goto(Number(b.dataset.go)))
  );

  document.getElementById('next')
    .addEventListener('click',()=>{

      if(!session.answers[item.id]) return;

      if(session.index < session.total-1) {
        goto(session.index+1);
        return;
      }

      const missing = session.items.findIndex(
        it=>!session.answers[it.id]
      );

      if(missing !== -1) {
        goto(missing);
        toast('Ainda falta responder esta questão.');
        return;
      }

      session.stage = 'result';
      session.completedAt = new Date().toISOString();

      persist();
      render();
      scrollTop();
    });
}

// BARRAS DOS APORTES

const axisHTML = (a,b,pa,pb,ca,cb) => `

  <div class="axis">

    <div class="axes-label">
      <span>${a} · ${pa}%</span>
      <span>${pb}% · ${b}</span>
    </div>

    <div
      class="axis-bar"
      role="img"
      aria-label="${a} ${pa}%, ${b} ${pb}%"
    >
      <div style="width:${pa}%;background:${ca}"></div>
      <div style="width:${pb}%;background:${cb}"></div>
    </div>

  </div>
`;

// RESULTADO FINAL

function renderResult() {

  resetTop.classList.remove('hidden');

  const r = calculate(session);
  const primary = r.main[0];
  const t = TEMPERAMENTOS[primary];
  const tied = r.main.length > 1;

  let start = 0;

  const stops = TYPES.map(k=>{
    const prev = start;

    start += r.percentages[k];

    return TEMPERAMENTOS[k].color +
      ' '+prev+'% '+start+'%';

  }).join(',');

  const secondary = r.next.length
    ? names(r.next)
    : 'Nenhum outro pontuado';

  const strengths = tied
    ? [...new Set(r.main.flatMap(
        k=>TEMPERAMENTOS[k].strengths.slice(0,1)
      ))]
    : t.strengths;

  const growth = tied
    ? [...new Set(r.main.flatMap(
        k=>TEMPERAMENTOS[k].growth.slice(0,1)
      ))]
    : t.growth;

  const descriptions = tied
    ? r.main.map(k =>
        TEMPERAMENTOS[k].name+': '+TEMPERAMENTOS[k].short
      ).join(' · ')
    : t.description;

  const date = session.completedAt
    ? new Date(session.completedAt).toLocaleDateString('pt-BR')
    : '';

  app.innerHTML = `

    <header class="result-head">

      <div>

        <p class="eyebrow">Seu perfil de temperamento</p>

        <h1>
          ${session.name
            ?'Resultado de '+escapeHtml(session.name)
            :'Seu resultado'}
        </h1>

        <p class="small">
          ${r.total} questões respondidas${date?' · '+date:''}
        </p>

      </div>

      <span class="pill">
        ${storageOk
          ?'✓ Salvo neste dispositivo'
          :'Armazenamento indisponível'}
      </span>

    </header>

    <section class="card result-hero">

      <div
        class="donut"
        role="img"
        aria-label="${TYPES.map(k =>
          TEMPERAMENTOS[k].name+' '+r.percentages[k]+'%'
        ).join(', ')}"
        style="background:conic-gradient(${stops})"
      >

        <div class="donut-center">
          <strong>${r.percentages[primary]}%</strong>
          <span>${tied?'Maior pontuação':t.name}</span>
        </div>

      </div>

      <div class="hero-copy">

        <span
          class="pill"
          style="background:${t.bg};color:${t.color}"
        >
          ${tied?'Empate de predominância':t.short}
        </span>

        <h2>${names(r.main)}</h2>

        <p>${descriptions}</p>

        <p class="secondary-type">
          <strong>
            ${tied?'Próxima tendência':'Temperamento secundário'}:
          </strong>
          ${secondary}.
        </p>

      </div>

    </section>

    <div class="result-grid">

      <section class="card">

        <h2>Composição dos temperamentos</h2>

        <p class="small">
          Distribuição das suas respostas, totalizando 100%.
        </p>

        ${r.ranked.map(k=>`

          <div class="metric">

            <div class="metric-top">

              <span class="metric-name">
                <i
                  class="swatch"
                  style="background:${TEMPERAMENTOS[k].color}"
                ></i>

                ${TEMPERAMENTOS[k].name}
              </span>

              <span class="metric-pct">
                ${r.percentages[k]}%
              </span>

            </div>

            <div class="bar-bg">
              <div
                class="bar-fill"
                style="background:${TEMPERAMENTOS[k].color};width:${r.percentages[k]}%"
              ></div>
            </div>

            <div class="small">
              ${TEMPERAMENTOS[k].qualities} ·
              ${r.counts[k]} de ${r.total} respostas
            </div>

          </div>

        `).join('')}

      </section>

      <section class="card">

        <h2>Aportes clássicos</h2>

        <p class="small">
          Duas dimensões de qualidades simbólicas da teoria tradicional.
        </p>

        <p style="margin:12px 0 0;font-weight:700;color:var(--teal)">
          Aporte predominante:
          ${r.hot===r.cold
            ?'equilíbrio quente/frio'
            :r.hot>r.cold?'quente':'frio'}
          e
          ${r.dry===r.wet
            ?'equilíbrio seco/úmido'
            :r.dry>r.wet?'seco':'úmido'}
        </p>

        ${axisHTML('Quente','Frio',r.hot,r.cold,'#C67A17','#3C638D')}

        ${axisHTML('Seco','Úmido',r.dry,r.wet,'#B64944','#337868')}

        <p class="axis-note">
          <strong>Quente:</strong> sanguíneo + colérico.
          <br>
          <strong>Frio:</strong> melancólico + fleumático.
          <br>
          <strong>Seco:</strong> colérico + melancólico.
          <br>
          <strong>Úmido:</strong> sanguíneo + fleumático.
        </p>

        <p class="axis-note">
          “Molhado” e “gelado” são entendidos aqui como úmido e frio.
          Não indicam temperatura corporal nem condição de saúde.
        </p>

      </section>

    </div>

    <div class="profile">

      <section class="card">
        <h2>Potencialidades</h2>
        <ul>
          ${strengths.map(x=>'<li>'+x+'</li>').join('')}
        </ul>
      </section>

      <section class="card">
        <h2>Caminhos de crescimento</h2>
        <ul>
          ${growth.map(x=>'<li>'+x+'</li>').join('')}
        </ul>
      </section>

    </div>

    <section class="card context-card">

      <h2>Como você respondeu em cada área</h2>

      <p class="small">
        Uma visão complementar das situações que fizeram parte do teste.
      </p>

      ${CATEGORIES.map(c=>{

        const v = r.contexts[c.id];

        const n = Object.values(v).reduce((a,b)=>a+b,0);

        const description = TYPES.map(
          k=>TEMPERAMENTOS[k].name+': '+v[k]
        ).join(', ');

        return `

          <div class="context-row">

            <div class="context-top">

              <strong>${c.label}</strong>

              <span class="small">${n} questões</span>

            </div>

            <div
              class="context-bar"
              role="img"
              aria-label="${description}"
            >

              ${TYPES.map(k=>`
                <div
                  style="width:${v[k]/n*100}%;background:${TEMPERAMENTOS[k].color}"
                  title="${TEMPERAMENTOS[k].name}: ${v[k]}"
                ></div>
              `).join('')}

            </div>

          </div>

        `;

      }).join('')}

      <div
        class="small"
        style="display:flex;gap:12px;flex-wrap:wrap;margin-top:14px"
      >

        ${TYPES.map(k=>`
          <span>
            <i
              class="swatch"
              style="background:${TEMPERAMENTOS[k].color}"
            ></i>
            ${TEMPERAMENTOS[k].name}
          </span>
        `).join('')}

      </div>

    </section>

    <div class="result-actions">

      <button class="primary" id="shareResult">
        Compartilhar resultado
      </button>

      <button class="secondary" id="printResult">
        Salvar / imprimir PDF
      </button>

      <button class="secondary" id="newTest">
        Refazer teste
      </button>

    </div>

    <p class="disclaimer">
      As porcentagens são proporções das respostas marcadas, não medidas
      psicológicas precisas. Sua personalidade pode apresentar diferentes
      tendências e variar conforme o contexto. Este teste é informal, não
      foi validado cientificamente e não substitui avaliação profissional.
      Os aportes representam associações históricas, não características
      físicas ou clínicas.
    </p>

    ${notice()}
  `;

  document.getElementById('shareResult')
    .addEventListener('click',()=>share(
      `Meu resultado no teste Essência${session.name?' ('+session.name+')':''}:\n`+
      r.ranked.map(
        k=>TEMPERAMENTOS[k].name+': '+r.percentages[k]+'%'
      ).join('\n')+
      `\nPredominante: ${names(r.main)}`+
      `\nQuente ${r.hot}% · Frio ${r.cold}%`+
      `\nSeco ${r.dry}% · Úmido ${r.wet}%`+
      `\nTeste informal de autoconhecimento.`,
      true
    ));

  document.getElementById('printResult')
    .addEventListener('click',()=>window.print());

  document.getElementById('newTest')
    .addEventListener('click',openReset);
}

// CONTROLE DE TELAS

function render() {

  if(!session) {
    renderSetup();

  } else if(session.stage === 'result') {
    renderResult();

  } else {
    renderQuiz();
  }
}

// REINICIAR TESTE

function openReset() {

  if(!session) return;

  if(typeof dialog.showModal === 'function') {

    dialog.showModal();

  } else if(window.confirm('Apagar respostas e resultado?')) {

    reset();
  }
}

function reset() {

  session = null;
  lengthSelection = 10;

  persist();

  if(dialog.open) {
    dialog.close();
  }

  render();
  scrollTop();

  toast('Teste reiniciado.');
}

// EVENTOS GERAIS

document.getElementById('shareSite')
  .addEventListener('click',()=>share('',true));

resetTop.addEventListener('click',openReset);

document.getElementById('cancelReset')
  .addEventListener('click',()=>dialog.close());

document.getElementById('confirmReset')
  .addEventListener('click',reset);

window.addEventListener('storage',e=>{

  if(e.key === STORAGE_KEY) {

    session = read();

    render();

    toast('Teste atualizado neste navegador.');
  }
});

// INICIALIZAÇÃO

render();
