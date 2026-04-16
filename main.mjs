import { initAuth, processLogin, processRegister, doLogout, switchView, switchTab, getCurrentUser } from './controller/AuthController.mjs';
import { renderAdminCursos, excluirCurso, openNewCourseModal, salvarCursoBuilder, renderAdminCategorias, salvarCategoria, excluirCategoria } from './controller/CursoController.mjs';
import { renderAdminUsuarios } from './controller/UsuarioController.mjs';
import { renderAlunoCursos, abrirPlayer, selecionarAula, concluirAulaAtual, renderCertificados } from './controller/ProgressoController.mjs';

import { renderFinanceiro, abrirCheckout, processarPagamento } from './controller/FinanceiroController.mjs';

import { DatabaseService } from './service/DatabaseService.mjs';

// Global window app object to avoid massive scopes
window.app = {
    // Auth & Route
    initAuth, processLogin, processRegister, doLogout, switchView, switchTab, getCurrentUser,
    
    // Admin Cursos, Categorias & Usuarios
    renderAdminCursos, excluirCurso, openNewCourseModal, salvarCursoBuilder,
    renderAdminCategorias, salvarCategoria, excluirCategoria,
    renderAdminUsuarios,
    
    // Aluno & Player
    renderAlunoCursos, abrirPlayer, selecionarAula, concluirAulaAtual, renderCertificados,
    
    // Financeiro
    renderFinanceiro, abrirCheckout, processarPagamento
};

document.addEventListener('DOMContentLoaded', () => {
    DatabaseService.initMocks();
    app.initAuth();
});
