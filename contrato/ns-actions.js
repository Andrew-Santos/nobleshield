// ============================================================
// NOBLE SHIELD SECURITY — ns-actions.js
// ============================================================

window.NS_Actions = {

    coletarDados() {
        const g = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };
        const clausulaEls = document.querySelectorAll('.ns-clausula-item');
        const clausulas = [];
        clausulaEls.forEach(el => {
            clausulas.push({
                titulo: el.querySelector('.ns-clausula-titulo')?.value?.trim() || '',
                texto:  el.querySelector('.ns-clausula-texto')?.value?.trim()  || '',
                preset: el.dataset.preset === 'true'
            });
        });
        return {
            // Contratante
            contratanteCNPJ:          g('ns-cnpj'),
            contratanteRazaoSocial:   g('ns-razao-social'),
            contratanteNomeFantasia:  g('ns-nome-fantasia'),
            contratanteEndereco:      g('ns-endereco'),
            contratanteCidade:        g('ns-cidade'),
            contratanteCEP:           g('ns-cep'),
            contratanteRepresentante: g('ns-representante'),
            contratanteCargo:         g('ns-cargo'),
            // Contratada
            contratadaCNPJ:           g('ns-cd-cnpj'),
            contratadaRazaoSocial:    g('ns-cd-razao-social'),
            contratadaNomeFantasia:   g('ns-cd-nome-fantasia'),
            contratadaEndereco:       g('ns-cd-endereco'),
            contratadaCidade:         g('ns-cd-cidade'),
            contratadaCEP:            g('ns-cd-cep'),
            contratadaRepresentante:  g('ns-cd-representante'),
            contratadaCargo:          g('ns-cd-cargo'),
            // Assinatura
            localAssinatura:          g('ns-local-assinatura'),
            dataAssinatura:           g('ns-data-assinatura'),
            foroComarca:              g('ns-foro'),
            clausulas
        };
    },

    salvar() {
        const ok = window.NS_Data.salvar(this.coletarDados());
        window.NS_UI?.notif(ok ? 'Rascunho salvo!' : 'Erro ao salvar.', ok ? 'success' : 'error');
    },

    apagarCache() {
        if (!confirm('Descartar o rascunho atual e iniciar novo contrato?')) return;
        window.NS_Data.apagar();
        window.NS_UI?.renderizar(true);
        window.NS_UI?.notif('Novo contrato iniciado.', 'success');
    },

    exportarPDF() {
        const dados = this.coletarDados();
        if (!dados.contratanteRazaoSocial && !dados.contratanteCNPJ) {
            window.NS_UI?.notif('Preencha os dados do contratante antes de exportar.', 'warning');
            return;
        }
        const html   = this._gerarHTML(dados);
        const janela = window.open('', '_blank');
        if (!janela) { window.NS_UI?.notif('Permita pop-ups para gerar o PDF.', 'warning'); return; }
        janela.document.write(html);
        janela.document.close();
        janela.onload = () => {
            setTimeout(() => {
                janela.focus();
                janela.alert('Para um PDF perfeito:\n\n• Desmarque "Cabeçalhos e rodapés"\n• Margens: Nenhuma\n• Papel: A4\n\nClique OK para imprimir.');
                janela.print();
            }, 600);
        };
    },

    // ─────────────────────────────────────────────────────────
    // GERAR HTML DO CONTRATO
    // ─────────────────────────────────────────────────────────
    _gerarHTML(d) {
        const esc   = (s) => (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
        const fmtDt = (s) => window.NS_Data.formatarDataContrato(s);

        // Determina dados da contratada: prefere o que foi digitado no formulário,
        // cai no fallback do NS_Data.CONTRATADA
        const cdFallback   = window.NS_Data.CONTRATADA;
        const cdRazao      = d.contratadaRazaoSocial   || cdFallback.razaoSocial;
        const cdFantasia   = d.contratadaNomeFantasia   || cdFallback.nomeFantasia;
        const cdCNPJ       = d.contratadaCNPJ           || cdFallback.cnpj;
        const cdEndereco   = d.contratadaEndereco       || cdFallback.endereco;
        const cdCidade     = d.contratadaCidade         || cdFallback.cidade;
        const cdCEP        = d.contratadaCEP            || cdFallback.cep;
        const cdRep        = d.contratadaRepresentante  || cdFallback.representante;
        const cdCargo      = d.contratadaCargo          || cdFallback.cargo;

        const numDoc     = new Date().toISOString().replace(/[-T:.Z]/g,'').slice(0,14);
        const dataGer    = new Date().toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
        const dataAssina = d.dataAssinatura ? fmtDt(d.dataAssinatura) : '_____ de __________________ de _______';

        // Cláusulas HTML
        const clausulasHTML = d.clausulas
            .filter(c => c.titulo || c.texto)
            .map((c, i) => {
                const ordinal = ['1ª','2ª','3ª','4ª','5ª','6ª','7ª','8ª','9ª','10ª'][i] || `${i+1}ª`;
                const textoFormatado = esc(c.texto)
                    .replace(/\n\n/g, '</p><p class="clausula-corpo">')
                    .replace(/\n/g, '<br>');
                return `
                <div class="clausula">
                    <div class="clausula-num-label">Cláusula ${ordinal}</div>
                    <p class="clausula-tit">${c.titulo ? esc(c.titulo.toUpperCase()) : ''}</p>
                    <p class="clausula-corpo">${textoFormatado}</p>
                </div>`;
            }).join('');

        // Endereço completo da contratante
        const endCT = [d.contratanteEndereco, d.contratanteCidade, d.contratanteCEP ? `CEP ${d.contratanteCEP}` : '']
            .filter(Boolean).join(', ');
        // Endereço completo da contratada
        const endCD = [cdEndereco, cdCidade, cdCEP ? `CEP ${cdCEP}` : '']
            .filter(Boolean).join(', ');

        return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Contrato – Noble Shield Security</title>
<link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>
/* ── Reset & base ─────────────────────────────────────── */
*, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }

:root {
    --navy:    #0A1E2E;
    --gold:    #C49A45;
    --gold-lt: #E8D5A3;
    --gold-bg: #faf7f0;
    --text:    #1a1a1a;
    --text-2:  #4b4b4b;
    --text-3:  #9ca3af;
    --border:  #e5e5e5;
    --bg-soft: #f9f9f9;
}
html {
    height: 100%;
}

body {
    font-family: 'EB Garamond', Georgia, serif;
    font-size: 11pt;
    line-height: 1.8;
    color: var(--text);
    background: #fff;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
    height: 100%;
}

/* ── Tabela estrutural ───────────────────────────────── */
/*
 * Técnica: thead/tfoot numa <table> são repetidos pelo Chrome
 * em cada página impressa. O tbody ocupa o espaço restante.
 * height:297mm na tabela + height:100% no td = tbody sempre
 * preenche a página toda, empurrando o tfoot para o fundo.
 */
.doc-table {
    width: 210mm;
    border-collapse: collapse;
    background: #fff;
    height: 100%;
}
.doc-table thead { display: table-header-group; }
.doc-table tfoot { display: table-footer-group; }
.doc-table tbody { display: table-row-group; height: 100%; }
.doc-table td    { padding: 0; }

/* Célula do tbody expande para ocupar toda a área disponível */
.doc-table tbody td {
    height: 100%;
    vertical-align: top;
}

/* ── CABEÇALHO ───────────────────────────────────────── */
.cab-fixo {
    width: 210mm;
    height: 22mm;
    background: var(--navy);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 22mm;
    border-bottom: 1.5px solid var(--gold);
}

/* ── RODAPÉ ──────────────────────────────────────────── */
.rodape-fixo {
    width: 210mm;
    height: 14mm;
    background: var(--navy);
    border-top: 1px solid var(--gold);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 22mm;
    font-family: 'Inter', sans-serif;
    font-size: 6.5pt;
}

/* ── Página (conteúdo) ───────────────────────────────── */
.pagina {
    width: 210mm;
    background: #fff;
    padding: 12mm 22mm 16mm;
    display: flex;
    flex-direction: column;
    min-height: calc(297mm - 22mm - 14mm);
}

.cab-logo-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
}
/* Imagem real da logo */
.cab-logo-img {
    height: 30px;
    width: auto;
    display: block;
}
/* Fallback: escudo SVG inline, só aparece se a imagem falhar */
.cab-logo-fallback {
    display: none;
    align-items: center;
    gap: 10px;
}
.cab-logo-fallback svg { width: 26px; height: 30px; }
.cab-brand { display: flex; flex-direction: column; line-height: 1.2; }
.cab-brand-nome {
    font-family: 'Inter', sans-serif;
    font-size: 10pt; font-weight: 600;
    color: #fff; letter-spacing: 0.06em;
}
.cab-brand-sub {
    font-family: 'Inter', sans-serif;
    font-size: 6.5pt; font-weight: 400;
    color: var(--gold); letter-spacing: 0.18em;
    text-transform: uppercase;
}


.cab-meta { text-align: right; font-family: 'Inter', sans-serif; }
.cab-meta-tipo {
    font-size: 7.5pt; font-weight: 600;
    text-transform: uppercase; letter-spacing: 0.14em;
    color: var(--gold-lt);
}
.cab-meta-num { font-size: 6.5pt; color: var(--text-3); margin-top: 1.5mm; }

/* ── Rodapé cores ────────────────────────────────────── */
.rodape-esq { color: var(--text-3); line-height: 1.6; }
.rodape-dir { text-align: right; color: var(--text-3); line-height: 1.6; }
.rodape-pag {
    font-size: 7.5pt; font-weight: 600;
    color: var(--gold);
}

/* ── TÍTULO ─────────────────────────────────────────── */
.titulo {
    text-align: center;
    margin-bottom: 9mm;
    padding-bottom: 7mm;
    border-bottom: 1px solid var(--border);
}
.titulo h1 {
    font-family: 'EB Garamond', serif;
    font-size: 15pt; font-weight: 600;
    letter-spacing: 0.07em; text-transform: uppercase;
    color: var(--navy); margin-bottom: 2mm;
}
.titulo-linha-ouro {
    width: 18mm; height: 2px;
    background: var(--gold);
    margin: 3mm auto 0; border-radius: 2px;
}

/* ── Qualificação das partes — parágrafo ────────────── */
.intro {
    font-style: italic;
    color: #6b7280;
    font-size: 10pt;
    margin-bottom: 4mm;
}
.parte {
    margin-bottom: 4mm;
    text-align: justify;
    hyphens: auto;
    -webkit-hyphens: auto;
}
.parte strong { font-weight: 600; font-style: normal; }

.fecho {
    font-style: italic;
    color: #6b7280;
    font-size: 10pt;
    margin-top: 3mm;
    margin-bottom: 7mm;
}

/* ── Divisor ────────────────────────────────────────── */
.divisor {
    border: none;
    border-top: 1px solid var(--border);
    margin: 6mm 0;
}
.divisor-gold {
    border: none;
    border-top: 1.5px solid var(--gold-lt);
    margin: 6mm 0;
}

/* ── Cláusulas ──────────────────────────────────────── */
.clausulas-wrap { display: flex; flex-direction: column; gap: 0; }

.clausula {
    page-break-inside: avoid;
    padding: 5mm 0;
    border-bottom: 1px solid var(--border);
}
.clausula:last-child { border-bottom: none; }

.clausula-num-label {
    font-family: 'Inter', sans-serif;
    font-size: 6.5pt;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    color: var(--gold);
    margin-bottom: 1.5mm;
}
.clausula-tit {
    font-family: 'EB Garamond', serif;
    font-weight: 600;
    font-size: 11pt;
    color: var(--navy);
    margin-bottom: 2mm;
    line-height: 1.3;
}
.clausula-corpo {
    text-align: justify;
    hyphens: auto;
    -webkit-hyphens: auto;
    line-height: 1.85;
    color: var(--text-2);
    font-size: 10.5pt;
    margin-bottom: 2mm;
}
.clausula-corpo:last-child { margin-bottom: 0; }

/* ── Assinaturas ────────────────────────────────────── */
.ass-section {
    margin-top: auto;
    padding-top: 10mm;
    page-break-inside: avoid;
}
.ass-local {
    text-align: right;
    font-style: italic;
    color: #6b7280;
    font-size: 10pt;
    margin-bottom: 10mm;
}
.ass-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14mm;
}
.ass-bloco { text-align: center; }
.ass-linha {
    border-top: 1px solid var(--navy);
    margin: 14mm 6mm 3.5mm;
}
.ass-nome {
    font-family: 'EB Garamond', serif;
    font-size: 10.5pt;
    font-weight: 600;
    color: var(--navy);
    line-height: 1.3;
}
.ass-qualif {
    font-family: 'Inter', sans-serif;
    font-size: 7.5pt;
    color: #6b7280;
    margin-top: 1mm;
    line-height: 1.5;
}
.ass-tipo {
    font-family: 'Inter', sans-serif;
    font-size: 6.5pt;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: var(--gold);
    margin-top: 2.5mm;
}

/* ── Print / Screen ─────────────────────────────────── */
@page { size: A4; margin: 0; }

@media print {
    body { background: #fff; }
    .doc-table   { box-shadow: none; }
    .clausula    { page-break-inside: avoid; break-inside: avoid; }
    .ass-section { page-break-inside: avoid; break-inside: avoid; }
}

@media screen {
    body { background: #d8d8d8; padding: 10mm 0; }
    .doc-table {
        margin: 0 auto;
        box-shadow: 0 6px 48px rgba(0,0,0,.18);
        margin-bottom: 10mm;
    }
}
</style>
</head>
<body>

<table class="doc-table" cellspacing="0" cellpadding="0">

  <!-- CABEÇALHO — Chrome repete em cada página -->
  <thead><tr><td>
    <div class="cab-fixo">
      <div class="cab-logo-wrap">
        <img class="cab-logo-img" src="LOGOBR.svg" alt="Noble Shield Security"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="cab-logo-fallback">
          <svg viewBox="0 0 28 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 0L0 5.6V16C0 24.4 6.08 32 14 32C21.92 32 28 24.4 28 16V5.6L14 0Z" fill="#C49A45" opacity="0.18"/>
            <path d="M14 2L2 7V16C2 23.6 7.36 30.2 14 30.2C20.64 30.2 26 23.6 26 16V7L14 2Z" stroke="#C49A45" stroke-width="1.2" fill="none"/>
            <text x="14" y="20" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="11" fill="#C49A45">S</text>
          </svg>
          <div class="cab-brand">
            <span class="cab-brand-nome">NOBLE SHIELD</span>
            <span class="cab-brand-sub">Security</span>
          </div>
        </div>
      </div>
      <div class="cab-meta">
        <div class="cab-meta-tipo">Contrato de Prestação de Serviços</div>
        <div class="cab-meta-num">Nº ${numDoc}</div>
      </div>
    </div>
  </td></tr></thead>

  <!-- RODAPÉ — Chrome repete em cada página -->
  <tfoot><tr><td>
    <div class="rodape-fixo">
      <div class="rodape-esq">
        <div>Noble Shield Security &nbsp;·&nbsp; CNPJ 64.121.990/0001-07</div>
        <div>Documento gerado em ${dataGer}</div>
      </div>
      <div class="rodape-dir">
        <div class="rodape-pag" id="rodape-pag-txt">Página 1</div>
        <div>${numDoc}</div>
      </div>
    </div>
  </td></tr></tfoot>

  <!-- CONTEÚDO -->
  <tbody><tr><td>
    <div class="pagina">

      <p class="intro">Pelo presente instrumento particular, as partes abaixo qualificadas:</p>

      <p class="parte">
        <strong>${esc(d.contratanteRazaoSocial || 'CONTRATANTE')}</strong>${d.contratanteNomeFantasia ? `, nome fantasia <strong>${esc(d.contratanteNomeFantasia)}</strong>` : ''},
        pessoa jurídica de direito privado, inscrita no CNPJ/MF sob o nº <strong>${esc(d.contratanteCNPJ || '__.___.___/____-__')}</strong>${d.contratanteEndereco ? `, com sede à ${esc(d.contratanteEndereco)}` : ''}${d.contratanteCidade ? `, ${esc(d.contratanteCidade)}` : ''}${d.contratanteCEP ? `, CEP ${esc(d.contratanteCEP)}` : ''}${d.contratanteRepresentante ? `, neste ato representada por <strong>${esc(d.contratanteRepresentante)}</strong>${d.contratanteCargo ? `, ${esc(d.contratanteCargo)}` : ''}` : ''},
        doravante denominada simplesmente <strong>CONTRATANTE</strong>;
      </p>

      <p class="parte">
        <strong>${esc(cdRazao)}</strong>, pessoa jurídica de direito privado, inscrita no CNPJ/MF sob o nº <strong>${esc(cdCNPJ)}</strong>${cdEndereco ? `, com sede à ${esc(cdEndereco)}` : ''}${cdCidade ? `, ${esc(cdCidade)}` : ''}${cdCEP ? `, CEP ${esc(cdCEP)}` : ''}${cdFantasia ? `, atuando sob o nome fantasia <strong>${esc(cdFantasia)}</strong>` : ''}${cdRep ? `, neste ato representada por <strong>${esc(cdRep)}</strong>${cdCargo ? `, ${esc(cdCargo)}` : ''}` : ''},
        doravante denominada simplesmente <strong>CONTRATADA</strong>;
      </p>

      <p class="fecho"><em>têm entre si, justo e contratado o seguinte:</em></p>
      <hr class="divisor">

      ${clausulasHTML ? `<div class="clausulas-wrap">${clausulasHTML}</div>` : ''}

      <div class="ass-section">
        <p class="ass-local">${esc(d.localAssinatura || 'São Paulo')}, ${dataAssina}</p>
        <div class="ass-grid">
          <div class="ass-bloco">
            <div class="ass-linha"></div>
            <div class="ass-nome">${esc(d.contratanteRazaoSocial || 'CONTRATANTE')}</div>
            ${d.contratanteRepresentante ? `<div class="ass-qualif">${esc(d.contratanteRepresentante)}${d.contratanteCargo ? ' · ' + esc(d.contratanteCargo) : ''}</div>` : ''}
            ${d.contratanteCNPJ ? `<div class="ass-qualif">CNPJ ${esc(d.contratanteCNPJ)}</div>` : ''}
            <div class="ass-tipo">Contratante</div>
          </div>
          <div class="ass-bloco">
            <div class="ass-linha"></div>
            <div class="ass-nome">${esc(cdFantasia || cdRazao)}</div>
            ${cdRep ? `<div class="ass-qualif">${esc(cdRep)}${cdCargo ? ' · ' + esc(cdCargo) : ''}</div>` : ''}
            <div class="ass-qualif">CNPJ ${esc(cdCNPJ)}</div>
            <div class="ass-tipo">Contratada</div>
          </div>
        </div>
      </div>

    </div>
  </td></tr></tbody>

</table>

<script>
(function () {
    var MM = 96 / 25.4;
    var UTIL_PX = (297 - 22 - 14) * MM;
    function totalPaginas() {
        var h = document.querySelector('.pagina');
        return h ? Math.max(1, Math.ceil(h.scrollHeight / UTIL_PX)) : 1;
    }
    function setPag(n) {
        var el = document.getElementById('rodape-pag-txt');
        if (el) el.textContent = 'Página 1 de ' + n;
    }
    window.addEventListener('load',        function () { setPag(totalPaginas()); });
    window.addEventListener('beforeprint', function () { setPag(totalPaginas()); });
})();
</script>
</body>
</html>`;
    },

    // ── Utilitários ───────────────────────────────────────────
    _numExtenso(n) {
        if (n === 0) return 'zero';
        const un = ['','um','dois','três','quatro','cinco','seis','sete','oito','nove',
                    'dez','onze','doze','treze','quatorze','quinze','dezesseis','dezessete','dezoito','dezenove'];
        const dz = ['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa'];
        const ct = ['','cem','duzentos','trezentos','quatrocentos','quinhentos',
                    'seiscentos','setecentos','oitocentos','novecentos'];
        if (n < 20)   return un[n];
        if (n < 100)  { const d=Math.floor(n/10),u=n%10; return dz[d]+(u?' e '+un[u]:''); }
        if (n < 1000) { const c=Math.floor(n/100),r=n%100; const base=(c===1&&r)?'cento':ct[c]; return base+(r?' e '+this._numExtenso(r):''); }
        const mil=Math.floor(n/1000),r=n%1000;
        const pref=mil===1?'mil':this._numExtenso(mil)+' mil';
        return pref+(r?' e '+this._numExtenso(r):'');
    },

    _valorExtenso(valor) {
        const int = Math.floor(valor);
        const cts = Math.round((valor - int) * 100);
        let txt = this._numExtenso(int) + (int === 1 ? ' real' : ' reais');
        if (cts > 0) txt += ' e ' + this._numExtenso(cts) + (cts === 1 ? ' centavo' : ' centavos');
        return txt;
    }
};