import { renderAdminCourses, excluirCurso, openCourseBuilder, saveCourse, addModuleToBuilder, appendModuleToBuilder, appendLessonToModule, renderUserCourses, openCoursePlayer, toggleAccordion, changeLesson } from './controller/CursoController.mjs';
import { switchView, processLogin, doLogout } from './controller/AuthController.mjs';
import { renderAdminTrilhas, openModalTrilha, closeModal, salvarTrilha, excluirTrilha } from './controller/TrilhaController.mjs';

Object.assign(window, {
    renderAdminCourses, excluirCurso, openCourseBuilder, saveCourse, addModuleToBuilder, appendModuleToBuilder, appendLessonToModule, renderUserCourses, openCoursePlayer, toggleAccordion, changeLesson,
    switchView, processLogin, doLogout,
    renderAdminTrilhas, openModalTrilha, closeModal, salvarTrilha, excluirTrilha
});

document.addEventListener('DOMContentLoaded', () => {
    switchView('login');
});
