// ============================================================
// NOBLE SHIELD SECURITY — ns-data.js
// ============================================================

window.NS_Data = {

    CACHE_KEY: 'ns_contrato_rascunho',

    CONTRATADA: {
        razaoSocial:   'SERVILAR COMPANY SERVICOS TERCEIRIZADOS LTDA',
        nomeFantasia:  'Noble Shield Security',
        cnpj:          '64.121.990/0001-07',
        endereco:      'Rua Ribeiro Couto, nº 21, Jardim Bela Vista',
        cidade:        'Santo André - SP',
        cep:           '09041-080',
        representante: 'Ana Carolina Goncalves Camporese Cavalheiro',
        cargo:         'Sócia'
    },

    CLAUSULAS_PADRAO: [
        {
            titulo: 'DO OBJETO',
            texto:  'O presente contrato tem por objeto a prestação de serviços de portaria e controle de acesso nas dependências da CONTRATANTE, mediante disponibilização de profissional(is) devidamente treinado(s) e habilitado(s), conforme escala, horários e condições estabelecidas neste instrumento.'
        },
        {
            titulo: 'DA EXECUÇÃO DOS SERVIÇOS',
            texto:  'Os serviços serão executados nas instalações da CONTRATANTE, nos dias e horários definidos entre as partes, cabendo ao(s) profissional(is) disponibilizado(s) realizar o controle de entrada e saída de pessoas e veículos, recepção de visitantes, atendimento de ocorrências de rotina e demais atividades inerentes à função.\n\nCompete exclusivamente à CONTRATADA recrutar, selecionar, admitir, supervisionar, treinar e, quando necessário, substituir o(s) profissional(is) alocado(s), sem que haja qualquer encargo adicional à CONTRATANTE por tais providências.\n\nEventual necessidade de aumento do número de profissionais ou alteração de escala deverá ser comunicada pela CONTRATANTE com antecedência mínima de 48 (quarenta e oito) horas, sendo o custo adicional acordado previamente entre as partes e incluído na cobrança do período subsequente.'
        },
        {
            titulo: 'DA RESPONSABILIDADE TRABALHISTA E PREVIDENCIÁRIA',
            texto:  'A CONTRATADA é a única e exclusiva empregadora do(s) profissional(is) disponibilizado(s), assumindo integral responsabilidade pelo cumprimento de todas as obrigações trabalhistas, previdenciárias, fiscais e fundiárias decorrentes do vínculo de emprego, incluindo, mas não se limitando a: salários, férias, 13º salário, FGTS, INSS e demais encargos legais.\n\nNão se estabelece, em nenhuma hipótese, vínculo empregatício entre a CONTRATANTE e o(s) profissional(is) designado(s) pela CONTRATADA para a execução dos serviços objeto deste contrato.'
        },
        {
            titulo: 'DO VALOR E FORMA DE PAGAMENTO',
            texto:  'Pela prestação dos serviços descritos neste contrato, a CONTRATANTE pagará à CONTRATADA os valores e nas condições estabelecidas neste instrumento.\n\nO não pagamento na data acordada ensejará a incidência de multa moratória de 2% (dois por cento) sobre o valor em atraso, acrescida de juros de mora de 1% (um por cento) ao mês, calculados pro rata die a partir do vencimento até a data do efetivo pagamento.\n\nA CONTRATANTE somente está autorizada a realizar pagamentos para os dados bancários ou chave Pix formalmente indicados pela CONTRATADA por escrito. Qualquer alteração nos dados de pagamento deverá ser comunicada pelo canal oficial estabelecido entre as partes, sendo de exclusiva responsabilidade da CONTRATANTE o pagamento realizado para dados não confirmados por esse meio.'
        },
        {
            titulo: 'DAS OBRIGAÇÕES DA CONTRATANTE',
            texto:  'São obrigações da CONTRATANTE:\n\na) Disponibilizar ao(s) profissional(is) local adequado para execução das atividades, incluindo espaço para refeições e higiene pessoal, quando necessário;\nb) Efetuar os pagamentos nas datas e condições pactuadas;\nc) Comunicar previamente qualquer alteração de escala, horário ou rotina que impacte a execução dos serviços;\nd) Zelar pela integridade física dos profissionais alocados, não os submetendo a situações de risco não previstas neste contrato;\ne) Não ceder ou transferir os direitos e obrigações deste contrato sem anuência prévia e por escrito da CONTRATADA.'
        },
        {
            titulo: 'DA RESPONSABILIDADE CIVIL',
            texto:  'A CONTRATADA responderá pelos danos materiais ou morais comprovadamente causados por seus prepostos no exercício das atividades contratadas, desde que devidamente caracterizadas a culpa ou o dolo, nos limites estabelecidos pela legislação civil vigente.\n\nA CONTRATANTE não poderá responsabilizar a CONTRATADA por eventos decorrentes de caso fortuito, força maior ou de ação de terceiros alheios à relação contratual.'
        },
        {
            titulo: 'DA VIGÊNCIA E RESCISÃO',
            texto:  'A vigência e as condições de rescisão deste contrato estão estabelecidas nas condições gerais deste instrumento.\n\nO descumprimento de qualquer obrigação prevista neste contrato, não sanado no prazo de 5 (cinco) dias úteis após notificação por escrito, faculta à parte prejudicada a rescisão imediata, sem prejuízo das perdas e danos cabíveis.'
        },
        {
            titulo: 'DA CONFIDENCIALIDADE',
            texto:  'As partes obrigam-se a manter absoluto sigilo sobre todas as informações técnicas, operacionais, comerciais e estratégicas obtidas em razão da execução deste contrato, não podendo divulgá-las, cedê-las ou utilizá-las para qualquer fim alheio ao cumprimento das obrigações aqui previstas, sob pena de responsabilização civil e criminal.\n\nA obrigação de sigilo permanece em vigor pelo prazo de 2 (dois) anos após o encerramento deste contrato.'
        },
        {
            titulo: 'DAS DISPOSIÇÕES GERAIS E FORO',
            texto:  'Este instrumento representa a totalidade do acordo entre as partes relativamente ao seu objeto, substituindo quaisquer entendimentos ou negociações anteriores, verbais ou escritas.\n\nAs comunicações entre as partes deverão ser realizadas por escrito, preferencialmente por e-mail ou aplicativo de mensagens previamente acordado entre as partes.\n\nFica eleito o foro da Comarca indicada neste contrato para dirimir eventuais controvérsias, com expressa renúncia a qualquer outro, por mais privilegiado que seja.'
        }
    ],

    async buscarCNPJ(cnpj) {
        const limpo = cnpj.replace(/\D/g, '');
        if (limpo.length !== 14) throw new Error('CNPJ deve ter 14 dígitos');
        const res = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${limpo}`);
        if (!res.ok) {
            if (res.status === 404) throw new Error('CNPJ não encontrado');
            throw new Error('Erro ao consultar CNPJ. Tente novamente.');
        }
        return this._normalizarCNPJ(await res.json());
    },

    _normalizarCNPJ(d) {
        const end = [d.logradouro, d.numero, d.complemento, d.bairro].filter(Boolean).join(', ');
        return {
            razaoSocial:  d.razao_social  || '',
            nomeFantasia: d.nome_fantasia || '',
            cnpj:         d.cnpj          || '',
            endereco:     end,
            cidade:       [d.municipio, d.uf].filter(Boolean).join(' - '),
            cep:          (d.cep || '').replace(/(\d{5})(\d{3})/, '$1-$2')
        };
    },

    formatarCNPJ(v) {
        const l = v.replace(/\D/g, '');
        return l.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
    },

    async buscarCEP(cep) {
        const limpo = cep.replace(/\D/g, '');
        if (limpo.length !== 8) throw new Error('CEP deve ter 8 dígitos');
        const res = await fetch(`https://viacep.com.br/ws/${limpo}/json/`);
        if (!res.ok) throw new Error('Erro ao consultar CEP');
        const d = await res.json();
        if (d.erro) throw new Error('CEP não encontrado');
        return {
            logradouro: d.logradouro || '',
            bairro:     d.bairro     || '',
            cidade:     d.localidade ? `${d.localidade} - ${d.uf}` : '',
            cep:        d.cep        || ''
        };
    },

    formatarCEP(v) {
        const l = v.replace(/\D/g, '');
        return l.replace(/(\d{5})(\d{3})/, '$1-$2');
    },

    salvar(dados) {
        try {
            localStorage.setItem(this.CACHE_KEY, JSON.stringify({ ...dados, _salvoEm: new Date().toISOString() }));
            return true;
        } catch (e) { return false; }
    },

    carregar() {
        try {
            const raw = localStorage.getItem(this.CACHE_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (e) { return null; }
    },

    apagar() {
        try { localStorage.removeItem(this.CACHE_KEY); return true; }
        catch (e) { return false; }
    },

    formatarDataContrato(iso) {
        if (!iso) return '';
        try {
            const d = new Date(iso + 'T12:00:00');
            const m = ['janeiro','fevereiro','março','abril','maio','junho',
                       'julho','agosto','setembro','outubro','novembro','dezembro'];
            return `${d.getDate()} de ${m[d.getMonth()]} de ${d.getFullYear()}`;
        } catch (_) { return iso; }
    },

    formatarDataSalvo(iso) {
        if (!iso) return '';
        try {
            return new Date(iso).toLocaleString('pt-BR', {
                day:'2-digit', month:'2-digit', year:'numeric',
                hour:'2-digit', minute:'2-digit'
            });
        } catch (_) { return ''; }
    }
};