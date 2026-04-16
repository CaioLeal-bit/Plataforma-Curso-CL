import { UsuarioService } from './UsuarioService.mjs';
import { CategoriaService, CursoService, ModuloService, AulaService } from './CursoService.mjs';
import { PlanoService } from './FinanceiroService.mjs';

export class DatabaseService {
    static initMocks() {
        const uSvc = new UsuarioService();
        const cSvc = new CategoriaService();
        const curSvc = new CursoService();
        const mSvc = new ModuloService();
        const aSvc = new AulaService();
        const pSvc = new PlanoService();

        // Usuário Admin default
        let admin = uSvc.getAdmin();

        // Categorias Mock
        if(cSvc.listar().length === 0) {
            cSvc.salvar({ ID_Categoria: 'cat1', Nome: 'Desenvolvimento', Descricao: 'Programação Web e Mobile' });
            cSvc.salvar({ ID_Categoria: 'cat2', Nome: 'Design', Descricao: 'UI/UX e Ferramentas' });
        }

        // Cursos Mock
        if(curSvc.listar().length === 0) {
            const c1 = curSvc.salvar({ ID_Curso: 'curso1', Titulo: 'Web Completo', Descricao: 'Aprenda HTML, CSS e JS', ID_Instrutor: admin.ID_Usuario, ID_Categoria: 'cat1', Nivel: 'Iniciante', TotalAulas: 2, TotalHoras: 10 });
            
            // Modulo do curso 1
            const m1 = mSvc.salvar({ ID_Modulo: 'mod1', ID_Curso: c1.ID_Curso, Titulo: 'Introdução ao HTML', Ordem: 1 });
            
            // Aulas do modulo 1
            aSvc.salvar({ ID_Aula: 'aula1', ID_Modulo: m1.ID_Modulo, Titulo: 'O que é Web?', TipoConteudo: 'Vídeo', DuracaoMinutos: 15, Ordem: 1 });
            aSvc.salvar({ ID_Aula: 'aula2', ID_Modulo: m1.ID_Modulo, Titulo: 'Tags Básicas', TipoConteudo: 'Texto', DuracaoMinutos: 25, Ordem: 2 });
            
            // Curso 2
            const c2 = curSvc.salvar({ ID_Curso: 'curso2', Titulo: 'UI Design com Figma', Descricao: 'Crie telas lindíssimas', ID_Instrutor: admin.ID_Usuario, ID_Categoria: 'cat2', Nivel: 'Intermediário', TotalAulas: 1, TotalHoras: 5 });
        }

        // Planos Mock
        if(pSvc.listar().length === 0) {
            pSvc.salvar({ ID_Plano: 'basic', Nome: 'Básico', Descricao: 'Acesso às aulas base', Preco: 29.90, DuracaoMeses: 1 });
            pSvc.salvar({ ID_Plano: 'premium', Nome: 'Premium', Descricao: 'Acesso ilimitado e Trilhas', Preco: 59.90, DuracaoMeses: 1 });
        }
    }
}
