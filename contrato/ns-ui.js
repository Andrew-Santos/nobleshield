// ============================================================
// NOBLE SHIELD SECURITY — ns-ui.js
// ============================================================

window.NS_UI = {

    renderizar(forcarNovo = false) {
        const root = document.getElementById('ns-root');
        if (!root) return;

        const cache = forcarNovo ? null : window.NS_Data.carregar();
        const hoje  = new Date().toISOString().slice(0, 10);
        const cd    = window.NS_Data.CONTRATADA;

        root.innerHTML = `
<div class="ns-module">

    <!-- TOPBAR -->
    <div class="ns-topbar">
        <div class="ns-topbar-brand">
            <img src="logo.svg" class="ns-topbar-logo" alt="Noble Shield Security"
                 onerror="this.style.display='none'">
            <div class="ns-topbar-divider"></div>
            <span class="ns-topbar-label">Gerador de Contratos</span>
        </div>
        <div class="ns-topbar-actions">
            <button id="ns-btn-salvar" class="ns-btn ns-btn-outline">
                <i class="ph ph-floppy-disk"></i><span>Salvar</span>
            </button>
            <button id="ns-btn-exportar" class="ns-btn ns-btn-primary">
                <i class="ph ph-file-pdf"></i><span>Gerar PDF</span>
            </button>
            <button id="ns-btn-novo" class="ns-btn ns-btn-ghost">
                <i class="ph ph-trash"></i><span>Novo</span>
            </button>
        </div>
    </div>

    <div class="ns-layout">

        ${cache ? `<div class="ns-cache-banner"><i class="ph ph-clock-clockwise"></i> Rascunho de ${window.NS_Data.formatarDataSalvo(cache._salvoEm)} recuperado automaticamente.</div>` : ''}

        <!-- 1. CONTRATANTE -->
        <div class="ns-card">
            <div class="ns-card-header">
                <div class="ns-card-header-left">
                    <i class="ph ph-buildings"></i>
                    <h2>Dados do Contratante</h2>
                </div>
            </div>
            <div class="ns-card-body">
                <div class="ns-info-box">
                    <i class="ph ph-info"></i>
                    <span>Digite o CNPJ e clique na lupa para preenchimento automático.</span>
                </div>
                <div class="ns-grid ns-grid-2">
                    <div class="ns-field">
                        <label class="ns-label">CNPJ</label>
                        <div class="ns-input-addon">
                            <input type="text" id="ns-cnpj" class="ns-input" placeholder="00.000.000/0000-00"
                                value="${this._esc(cache?.contratanteCNPJ || '')}" maxlength="18" inputmode="numeric">
                            <button class="ns-addon-btn" id="ns-btn-cnpj">
                                <span id="ns-cnpj-spin" class="ns-spinner hidden"></span>
                                <i id="ns-cnpj-icon" class="ph ph-magnifying-glass"></i>
                            </button>
                        </div>
                    </div>
                    <div class="ns-field">
                        <label class="ns-label">Razão Social</label>
                        <input type="text" id="ns-razao-social" class="ns-input" placeholder="Razão social completa"
                            value="${this._esc(cache?.contratanteRazaoSocial || '')}">
                    </div>
                </div>
                <div class="ns-grid ns-grid-2">
                    <div class="ns-field">
                        <label class="ns-label">Nome Fantasia <span style="font-weight:400;text-transform:none;letter-spacing:0;font-size:10px;color:var(--text-3);">(opcional)</span></label>
                        <input type="text" id="ns-nome-fantasia" class="ns-input" placeholder="Nome fantasia"
                            value="${this._esc(cache?.contratanteNomeFantasia || '')}">
                    </div>
                    <div class="ns-field">
                        <label class="ns-label">CEP</label>
                        <div class="ns-input-addon">
                            <input type="text" id="ns-cep" class="ns-input" placeholder="00000-000"
                                value="${this._esc(cache?.contratanteCEP || '')}" maxlength="9" inputmode="numeric">
                            <button class="ns-addon-btn" id="ns-btn-cep">
                                <span id="ns-cep-spin" class="ns-spinner hidden"></span>
                                <i id="ns-cep-icon" class="ph ph-map-pin"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="ns-grid ns-grid-3">
                    <div class="ns-field ns-span-2">
                        <label class="ns-label">Endereço</label>
                        <input type="text" id="ns-endereco" class="ns-input" placeholder="Logradouro, número, complemento, bairro"
                            value="${this._esc(cache?.contratanteEndereco || '')}">
                    </div>
                    <div class="ns-field">
                        <label class="ns-label">Cidade / UF</label>
                        <input type="text" id="ns-cidade" class="ns-input" placeholder="Ex: São Paulo - SP"
                            value="${this._esc(cache?.contratanteCidade || '')}">
                    </div>
                </div>
                <div class="ns-grid ns-grid-2">
                    <div class="ns-field">
                        <label class="ns-label">Representante Legal</label>
                        <input type="text" id="ns-representante" class="ns-input" placeholder="Nome completo do signatário"
                            value="${this._esc(cache?.contratanteRepresentante || '')}">
                    </div>
                    <div class="ns-field">
                        <label class="ns-label">Cargo / Qualificação</label>
                        <input type="text" id="ns-cargo" class="ns-input" placeholder="Ex: Sócio-Administrador, Diretor"
                            value="${this._esc(cache?.contratanteCargo || '')}">
                    </div>
                </div>
            </div>
        </div>

        <!-- 2. CONTRATADA -->
        <div class="ns-card">
            <div class="ns-card-header">
                <div class="ns-card-header-left">
                    <i class="ph ph-shield-check"></i>
                    <h2>Dados da Contratada</h2>
                </div>
            </div>
            <div class="ns-card-body">
                <div class="ns-info-box">
                    <i class="ph ph-info"></i>
                    <span>Pré-preenchido com os dados da Noble Shield. Edite se necessário.</span>
                </div>
                <div class="ns-grid ns-grid-2">
                    <div class="ns-field">
                        <label class="ns-label">CNPJ</label>
                        <div class="ns-input-addon">
                            <input type="text" id="ns-cd-cnpj" class="ns-input" placeholder="00.000.000/0000-00"
                                value="${this._esc(cache?.contratadaCNPJ || cd.cnpj)}" maxlength="18" inputmode="numeric">
                            <button class="ns-addon-btn" id="ns-btn-cd-cnpj">
                                <span id="ns-cd-cnpj-spin" class="ns-spinner hidden"></span>
                                <i id="ns-cd-cnpj-icon" class="ph ph-magnifying-glass"></i>
                            </button>
                        </div>
                    </div>
                    <div class="ns-field">
                        <label class="ns-label">Razão Social</label>
                        <input type="text" id="ns-cd-razao-social" class="ns-input" placeholder="Razão social completa"
                            value="${this._esc(cache?.contratadaRazaoSocial || cd.razaoSocial)}">
                    </div>
                </div>
                <div class="ns-grid ns-grid-2">
                    <div class="ns-field">
                        <label class="ns-label">Nome Fantasia</label>
                        <input type="text" id="ns-cd-nome-fantasia" class="ns-input" placeholder="Nome fantasia"
                            value="${this._esc(cache?.contratadaNomeFantasia || cd.nomeFantasia)}">
                    </div>
                    <div class="ns-field">
                        <label class="ns-label">CEP</label>
                        <div class="ns-input-addon">
                            <input type="text" id="ns-cd-cep" class="ns-input" placeholder="00000-000"
                                value="${this._esc(cache?.contratadaCEP || cd.cep)}" maxlength="9" inputmode="numeric">
                            <button class="ns-addon-btn" id="ns-btn-cd-cep">
                                <span id="ns-cd-cep-spin" class="ns-spinner hidden"></span>
                                <i id="ns-cd-cep-icon" class="ph ph-map-pin"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="ns-grid ns-grid-3">
                    <div class="ns-field ns-span-2">
                        <label class="ns-label">Endereço</label>
                        <input type="text" id="ns-cd-endereco" class="ns-input" placeholder="Logradouro, número, complemento, bairro"
                            value="${this._esc(cache?.contratadaEndereco || cd.endereco)}">
                    </div>
                    <div class="ns-field">
                        <label class="ns-label">Cidade / UF</label>
                        <input type="text" id="ns-cd-cidade" class="ns-input" placeholder="Ex: São Paulo - SP"
                            value="${this._esc(cache?.contratadaCidade || cd.cidade)}">
                    </div>
                </div>
                <div class="ns-grid ns-grid-2">
                    <div class="ns-field">
                        <label class="ns-label">Representante Legal</label>
                        <input type="text" id="ns-cd-representante" class="ns-input" placeholder="Nome completo do signatário"
                            value="${this._esc(cache?.contratadaRepresentante || cd.representante)}">
                    </div>
                    <div class="ns-field">
                        <label class="ns-label">Cargo / Qualificação</label>
                        <input type="text" id="ns-cd-cargo" class="ns-input" placeholder="Ex: Sócia, Diretor"
                            value="${this._esc(cache?.contratadaCargo || cd.cargo)}">
                    </div>
                </div>
            </div>
        </div>

        <!-- 3. CLÁUSULAS -->
        <div class="ns-card">
            <div class="ns-card-header">
                <div class="ns-card-header-left">
                    <i class="ph ph-article"></i>
                    <h2>Cláusulas Contratuais</h2>
                </div>
                <div style="display:flex;gap:6px;">
                    <button id="ns-btn-add-clausula" class="ns-btn ns-btn-primary ns-btn-sm">
                        <i class="ph ph-plus"></i><span>Adicionar</span>
                    </button>
                </div>
            </div>
            <div class="ns-card-body">
                <div id="ns-clausulas-lista" class="ns-clausulas-lista"></div>
                <div id="ns-clausulas-empty" class="ns-clausulas-empty">
                    <i class="ph ph-article"></i>
                    <p>Nenhuma cláusula adicionada.<br>Clique em <strong>Adicionar</strong> para incluir cláusulas ao contrato.</p>
                </div>
                <div id="ns-btn-add-clausula-bottom-wrap" style="display:none; padding-top:4px;">
                    <button id="ns-btn-add-clausula-bottom" class="ns-btn ns-btn-outline" style="width:100%;justify-content:center;">
                        <i class="ph ph-plus"></i><span>Adicionar nova cláusula</span>
                    </button>
                </div>
            </div>
        </div>

        <!-- 4. ASSINATURA -->
        <div class="ns-card">
            <div class="ns-card-header">
                <div class="ns-card-header-left">
                    <i class="ph ph-pen-nib"></i>
                    <h2>Assinatura e Foro</h2>
                </div>
            </div>
            <div class="ns-card-body">
                <div class="ns-grid ns-grid-3">
                    <div class="ns-field">
                        <label class="ns-label">Local de Assinatura <span class="ns-label-preset">padrão</span></label>
                        <input type="text" id="ns-local-assinatura" class="ns-input" placeholder="Ex: São Paulo, SP"
                            value="${this._esc(cache?.localAssinatura || 'São Paulo')}">
                    </div>
                    <div class="ns-field">
                        <label class="ns-label">Data de Assinatura</label>
                        <input type="date" id="ns-data-assinatura" class="ns-input"
                            value="${this._esc(cache?.dataAssinatura || hoje)}">
                    </div>
                    <div class="ns-field">
                        <label class="ns-label">Foro <span class="ns-label-preset">padrão</span></label>
                        <input type="text" id="ns-foro" class="ns-input" placeholder="Ex: São Paulo - SP"
                            value="${this._esc(cache?.foroComarca || 'São Paulo - SP')}">
                    </div>
                </div>
            </div>
        </div>

    </div>
</div>

<div id="ns-notif" class="ns-notif">
    <i id="ns-notif-icon" class="ph ph-check-circle"></i>
    <span id="ns-notif-txt"></span>
</div>`;

        this._inicializarClausulas(cache?.clausulas || null);
        this._bindEventos();
    },

    // ── Cláusulas ─────────────────────────────────────────────
    _inicializarClausulas(clausulas) {
        const lista = document.getElementById('ns-clausulas-lista');
        const empty = document.getElementById('ns-clausulas-empty');
        if (!lista) return;
        if (!clausulas || clausulas.length === 0) {
            lista.innerHTML = '';
            if (empty) empty.style.display = 'flex';
            return;
        }
        clausulas.forEach(c => this._adicionarClausulaDom(c.titulo, c.texto, c.preset));
    },

    _adicionarClausulaDom(titulo = '', texto = '', preset = false) {
        const lista = document.getElementById('ns-clausulas-lista');
        const empty = document.getElementById('ns-clausulas-empty');
        if (!lista) return;
        if (empty) empty.style.display = 'none';
        const bottomWrap = document.getElementById('ns-btn-add-clausula-bottom-wrap');
        if (bottomWrap) bottomWrap.style.display = 'block';

        const item = document.createElement('div');
        item.className = 'ns-clausula-item' + (preset ? ' ns-preset-clause' : '');
        item.draggable = true;
        item.dataset.preset = preset ? 'true' : 'false';

        item.innerHTML = `
            <div class="ns-clausula-header">
                <div style="display:flex;align-items:center;gap:6px;">
                    <div class="ns-clausula-handle"><i class="ph ph-dots-six-vertical"></i></div>
                    <span class="ns-clausula-num">Cláusula</span>
                    ${preset ? '<span class="ns-label-preset">padrão</span>' : ''}
                </div>
                <button class="ns-clausula-remover" title="Remover">
                    <i class="ph ph-x"></i>
                </button>
            </div>
            <div class="ns-clausula-conteudo">
                <div class="ns-field">
                    <label class="ns-label">Título</label>
                    <input type="text" class="ns-input ns-clausula-titulo"
                        placeholder="Ex: DA RESCISÃO" value="${this._esc(titulo)}">
                </div>
                <div class="ns-field">
                    <label class="ns-label">Texto</label>
                    <textarea class="ns-textarea ns-clausula-texto" rows="4"
                        placeholder="Conteúdo desta cláusula...">${this._esc(texto)}</textarea>
                </div>
            </div>`;

        lista.appendChild(item);

        item.querySelector('.ns-clausula-remover').addEventListener('click', () => {
            item.classList.add('ns-clausula-saindo');
            setTimeout(() => {
                item.remove();
                this._renumerar();
                const rest = lista.querySelectorAll('.ns-clausula-item').length;
                if (rest === 0 && empty) empty.style.display = 'flex';
                const bottomWrap = document.getElementById('ns-btn-add-clausula-bottom-wrap');
                if (rest === 0 && bottomWrap) bottomWrap.style.display = 'none';
            }, 200);
        });

        this._bindDrag(item);
        this._renumerar();
    },

    _renumerar() {
        document.querySelectorAll('.ns-clausula-item .ns-clausula-num').forEach((el, i) => {
            el.textContent = `Cláusula ${i + 1}`;
        });
    },

    _bindDrag(item) {
        item.addEventListener('dragstart', (e) => {
            e.dataTransfer.effectAllowed = 'move';
            item.classList.add('ns-dragging');
            window._nsDrag = item;
        });
        item.addEventListener('dragend', () => {
            item.classList.remove('ns-dragging');
            document.querySelectorAll('.ns-clausula-item').forEach(el => el.classList.remove('ns-drag-over'));
            this._renumerar();
        });
        item.addEventListener('dragover', (e) => {
            e.preventDefault();
            const drag = window._nsDrag;
            if (drag && drag !== item) {
                const lista = item.parentNode;
                const all   = [...lista.querySelectorAll('.ns-clausula-item')];
                document.querySelectorAll('.ns-clausula-item').forEach(el => el.classList.remove('ns-drag-over'));
                item.classList.add('ns-drag-over');
                if (all.indexOf(drag) < all.indexOf(item)) lista.insertBefore(drag, item.nextSibling);
                else lista.insertBefore(drag, item);
            }
        });
        item.addEventListener('dragleave', () => item.classList.remove('ns-drag-over'));
        item.addEventListener('drop', (e) => { e.preventDefault(); item.classList.remove('ns-drag-over'); });
    },

    // ── Busca CNPJ / CEP ──────────────────────────────────────
    async _buscarCNPJ(prefixo = '') {
        const spinId = prefixo ? `ns-${prefixo}-cnpj-spin` : 'ns-cnpj-spin';
        const iconId = prefixo ? `ns-${prefixo}-cnpj-icon` : 'ns-cnpj-icon';
        const inputId = prefixo ? `ns-${prefixo}-cnpj` : 'ns-cnpj';
        const spin = document.getElementById(spinId);
        const icon = document.getElementById(iconId);
        if (spin) spin.classList.remove('hidden');
        if (icon) icon.style.display = 'none';
        try {
            this.notif('Consultando CNPJ...', 'info');
            const cnpj  = document.getElementById(inputId)?.value || '';
            const dados = await window.NS_Data.buscarCNPJ(cnpj);
            if (prefixo) {
                this._setVal('ns-cd-cnpj',          window.NS_Data.formatarCNPJ(dados.cnpj));
                this._setVal('ns-cd-razao-social',  dados.razaoSocial);
                this._setVal('ns-cd-nome-fantasia', dados.nomeFantasia);
                this._setVal('ns-cd-endereco',      dados.endereco);
                this._setVal('ns-cd-cidade',        dados.cidade);
                this._setVal('ns-cd-cep',           dados.cep);
            } else {
                this._setVal('ns-cnpj',          window.NS_Data.formatarCNPJ(dados.cnpj));
                this._setVal('ns-razao-social',  dados.razaoSocial);
                this._setVal('ns-nome-fantasia', dados.nomeFantasia);
                this._setVal('ns-endereco',      dados.endereco);
                this._setVal('ns-cidade',        dados.cidade);
                this._setVal('ns-cep',           dados.cep);
            }
            this.notif('Dados do CNPJ preenchidos!', 'success');
        } catch (e) {
            this.notif(e.message || 'Erro ao consultar CNPJ', 'error');
        } finally {
            if (spin) spin.classList.add('hidden');
            if (icon) icon.style.display = '';
        }
    },

    async _buscarCEP(prefixo = '') {
        const spinId  = prefixo ? `ns-${prefixo}-cep-spin` : 'ns-cep-spin';
        const iconId  = prefixo ? `ns-${prefixo}-cep-icon` : 'ns-cep-icon';
        const inputId = prefixo ? `ns-${prefixo}-cep`      : 'ns-cep';
        const endId   = prefixo ? `ns-${prefixo}-endereco`  : 'ns-endereco';
        const cidId   = prefixo ? `ns-${prefixo}-cidade`    : 'ns-cidade';
        const spin = document.getElementById(spinId);
        const icon = document.getElementById(iconId);
        if (spin) spin.classList.remove('hidden');
        if (icon) icon.style.display = 'none';
        try {
            this.notif('Consultando CEP...', 'info');
            const cep   = document.getElementById(inputId)?.value || '';
            const dados = await window.NS_Data.buscarCEP(cep);
            if (dados.logradouro) {
                const endAtual = document.getElementById(endId)?.value || '';
                if (!endAtual.trim()) this._setVal(endId, [dados.logradouro, dados.bairro].filter(Boolean).join(', '));
            }
            this._setVal(cidId,   dados.cidade);
            this._setVal(inputId, window.NS_Data.formatarCEP(dados.cep || cep));
            this.notif('CEP localizado!', 'success');
        } catch (e) {
            this.notif(e.message || 'Erro ao consultar CEP', 'error');
        } finally {
            if (spin) spin.classList.add('hidden');
            if (icon) icon.style.display = '';
        }
    },

    // ── Máscaras ──────────────────────────────────────────────
    _bindMascaraCNPJ(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g,'').slice(0,14);
            v = v.replace(/^(\d{2})(\d)/,         '$1.$2')
                 .replace(/^(\d{2})\.(\d{3})(\d)/,'$1.$2.$3')
                 .replace(/\.(\d{3})(\d)/,         '.$1/$2')
                 .replace(/(\d{4})(\d)/,           '$1-$2');
            e.target.value = v;
        });
    },

    _bindMascaraCEP(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g,'').slice(0,8);
            v = v.replace(/(\d{5})(\d)/,'$1-$2');
            e.target.value = v;
        });
    },

    // ── Notificação ───────────────────────────────────────────
    notif(txt, tipo = 'success') {
        const el   = document.getElementById('ns-notif');
        const icon = document.getElementById('ns-notif-icon');
        const span = document.getElementById('ns-notif-txt');
        if (!el || !span) return;
        const icons = { success:'ph-check-circle', error:'ph-x-circle', warning:'ph-warning', info:'ph-info' };
        if (icon) icon.className = `ph ${icons[tipo] || 'ph-info'}`;
        el.className = `ns-notif ${tipo}`;
        span.textContent = txt;
        el.classList.add('visible');
        clearTimeout(this._notifTimer);
        this._notifTimer = setTimeout(() => el.classList.remove('visible'), 3500);
    },

    // ── Bind de eventos ───────────────────────────────────────
    _bindEventos() {
        document.getElementById('ns-btn-salvar')?.addEventListener('click',   () => window.NS_Actions.salvar());
        document.getElementById('ns-btn-exportar')?.addEventListener('click', () => window.NS_Actions.exportarPDF());
        document.getElementById('ns-btn-novo')?.addEventListener('click',     () => window.NS_Actions.apagarCache());

        // Contratante — CNPJ
        this._bindMascaraCNPJ('ns-cnpj');
        document.getElementById('ns-btn-cnpj')?.addEventListener('click', () => this._buscarCNPJ());
        document.getElementById('ns-cnpj')?.addEventListener('keydown', (e) => { if (e.key==='Enter') { e.preventDefault(); this._buscarCNPJ(); } });

        // Contratante — CEP
        this._bindMascaraCEP('ns-cep');
        document.getElementById('ns-btn-cep')?.addEventListener('click', () => this._buscarCEP());
        document.getElementById('ns-cep')?.addEventListener('keydown', (e) => { if (e.key==='Enter') { e.preventDefault(); this._buscarCEP(); } });

        // Contratada — CNPJ
        this._bindMascaraCNPJ('ns-cd-cnpj');
        document.getElementById('ns-btn-cd-cnpj')?.addEventListener('click', () => this._buscarCNPJ('cd'));
        document.getElementById('ns-cd-cnpj')?.addEventListener('keydown', (e) => { if (e.key==='Enter') { e.preventDefault(); this._buscarCNPJ('cd'); } });

        // Contratada — CEP
        this._bindMascaraCEP('ns-cd-cep');
        document.getElementById('ns-btn-cd-cep')?.addEventListener('click', () => this._buscarCEP('cd'));
        document.getElementById('ns-cd-cep')?.addEventListener('keydown', (e) => { if (e.key==='Enter') { e.preventDefault(); this._buscarCEP('cd'); } });

        // Cláusulas
        document.getElementById('ns-btn-add-clausula')?.addEventListener('click', () => this._adicionarClausulaDom());
        document.getElementById('ns-btn-add-clausula-bottom')?.addEventListener('click', () => this._adicionarClausulaDom());
    },

    // ── Helpers ───────────────────────────────────────────────
    _setVal(id, val) { const el = document.getElementById(id); if (el && val) el.value = val; },
    _esc(s) { if (!s) return ''; return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
};