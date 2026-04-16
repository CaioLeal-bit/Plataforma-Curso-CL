import { CursoService, ModuloService, AulaService } from '../service/CursoService.mjs';
import { ProgressoService, CertificadoService } from '../service/ProgressoService.mjs';

const cSvc = new CursoService();
const mSvc = new ModuloService();
const aSvc = new AulaService();
const progSvc = new ProgressoService();
const certSvc = new CertificadoService();

// ======== ALUNO DASHBOARD ========
export function renderAlunoCursos() {
    const grid = document.getElementById('aluno-tab-cursos');
    if(!grid) return;
    const todosCursos = cSvc.listar();

    grid.innerHTML = todosCursos.map(c => {
        // Quantas aulas tem esse curso?
        const modulos = mSvc.buscarTodosPor('ID_Curso', c.ID_Curso);
        const aulasDoCurso = [];
        modulos.forEach(m => aulasDoCurso.push(...aSvc.buscarTodosPor('ID_Modulo', m.ID_Modulo)));
        
        // Quantas concluídas?
        const u = app.getCurrentUser();
        const concluided = progSvc.obterAulasConcluidasDoCurso(u.ID_Usuario, aulasDoCurso.map(a => a.ID_Aula));
        
        let progPct = aulasDoCurso.length === 0 ? 0 : Math.round((concluided.length / aulasDoCurso.length) * 100);

        return `
        <div class="col-md-4">
            <div class="card hover-card h-100">
                <div class="card-img-top bg-purple" style="height: 120px;"></div>
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title fw-bold">${c.Titulo}</h5>
                    <p class="text-muted small">${aulasDoCurso.length} Aulas</p>
                    <div class="progress mb-3" style="height: 10px;">
                        <div class="progress-bar bg-success" role="progressbar" style="width: ${progPct}%"></div>
                    </div>
                    <button class="btn btn-outline-purple mt-auto" onclick="app.abrirPlayer('${c.ID_Curso}')">Assistir</button>
                </div>
            </div>
        </div>`;
    }).join('');
}

// ======== PLAYER ========
let currentCurso = null;
let currentAula = null;

export function abrirPlayer(ID_Curso) {
    currentCurso = cSvc.buscarPorId(ID_Curso);
    app.switchView('player');
    document.getElementById('player-curso-titulo').innerText = currentCurso.Titulo;
    
    const accordion = document.getElementById('player-accordion');
    accordion.innerHTML = '';
    
    const u = app.getCurrentUser();
    const modulos = mSvc.buscarTodosPor('ID_Curso', currentCurso.ID_Curso).sort((a,b) => a.Ordem - b.Ordem);
    
    let isFirst = true;

    modulos.forEach(mod => {
        const aulas = aSvc.buscarTodosPor('ID_Modulo', mod.ID_Modulo).sort((a,b) => a.Ordem - b.Ordem);
        const aulaListHtml = aulas.map(aula => {
            const isFeita = progSvc.listar().find(p => p.ID_Usuario === u.ID_Usuario && p.ID_Aula === aula.ID_Aula && p.Status === 'Concluído');
            const icon = isFeita ? '<i class="bi bi-check-circle-fill text-success me-2"></i>' : '<i class="bi bi-play-circle me-2"></i>';
            return `<a href="#" class="list-group-item list-group-item-action d-flex align-items-center" onclick="app.selecionarAula('${aula.ID_Aula}')">${icon} ${aula.Titulo}</a>`;
        }).join('');

        accordion.innerHTML += `
        <div class="accordion-item">
            <h2 class="accordion-header">
                <button class="accordion-button ${isFirst ? '' : 'collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-${mod.ID_Modulo}">
                    ${mod.Titulo}
                </button>
            </h2>
            <div id="collapse-${mod.ID_Modulo}" class="accordion-collapse collapse ${isFirst ? 'show' : ''}" data-bs-parent="#player-accordion">
                <div class="accordion-body p-0">
                    <div class="list-group list-group-flush">${aulaListHtml}</div>
                </div>
            </div>
        </div>`;
        isFirst = false;
    });

    // Auto-select
    if(modulos.length > 0) {
        const primeiaAula = aSvc.buscarTodosPor('ID_Modulo', modulos[0].ID_Modulo).sort((a,b)=>a.Ordem-b.Ordem)[0];
        if(primeiaAula) selecionarAula(primeiaAula.ID_Aula);
    }
}

export function selecionarAula(ID_Aula) {
    currentAula = aSvc.buscarPorId(ID_Aula);
    document.getElementById('player-aula-titulo').innerText = currentAula.Titulo;
    document.getElementById('player-aula-desc').innerText = `Tipo: ${currentAula.TipoConteudo} | Duração: ${currentAula.DuracaoMinutos} min`;
}

export function concluirAulaAtual() {
    if(!currentAula) return;
    const u = app.getCurrentUser();
    progSvc.marcarConcluido(u.ID_Usuario, currentAula.ID_Aula);
    
    // Verifica se completou o curso para gerar certificado
    checarCertificado(currentCurso.ID_Curso);
    app.abrirPlayer(currentCurso.ID_Curso); // recarrega a UI
}

function checarCertificado(ID_Curso) {
    const u = app.getCurrentUser();
    if(certSvc.temCertificado(u.ID_Usuario, ID_Curso)) return; // já tem

    const modulos = mSvc.buscarTodosPor('ID_Curso', ID_Curso);
    let allAulas = [];
    modulos.forEach(m => allAulas.push(...aSvc.buscarTodosPor('ID_Modulo', m.ID_Modulo)));
    
    const concluidas = progSvc.obterAulasConcluidasDoCurso(u.ID_Usuario, allAulas.map(a=>a.ID_Aula));
    if(concluidas.length === allAulas.length && allAulas.length > 0) {
        const cert = certSvc.salvar({ ID_Usuario: u.ID_Usuario, ID_Curso: ID_Curso });
        alert('Parabéns! Você concluiu o curso e ganhou um certificado!\nCódigo: '+cert.CodigoVerificacao);
    }
}

// ======== ALUNO CERTIFICADOS ========
export function renderCertificados() {
    const grid = document.getElementById('certificados-list');
    const u = app.getCurrentUser();
    const certs = certSvc.buscarTodosPor('ID_Usuario', u.ID_Usuario);
    
    if(certs.length === 0) {
        grid.innerHTML = '<div class="alert alert-warning">Você ainda não possui certificados. Termine 100% de um curso.</div>';
        return;
    }

    grid.innerHTML = certs.map(cert => {
        const curso = cSvc.buscarPorId(cert.ID_Curso);
        return `
        <div class="col-md-6">
            <div class="card shadow-sm border-success">
                <div class="card-body text-center py-5">
                    <i class="bi bi-award-fill display-1 text-warning mb-3"></i>
                    <h4>Certificado de Conclusão</h4>
                    <p class="fs-5">${curso?.Titulo}</p>
                    <hr>
                    <div class="d-flex justify-content-between text-muted small">
                        <span>Emissão: ${new Date(cert.DataEmissao).toLocaleDateString()}</span>
                        <span>Código: <strong>${cert.CodigoVerificacao}</strong></span>
                    </div>
                </div>
            </div>
        </div>
        `;
    }).join('');
}
