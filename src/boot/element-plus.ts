import { boot } from 'quasar/wrappers';
import ElementPlus from 'element-plus';

export default boot(({ app }) => {
  // Registra o Element Plus
  app.use(ElementPlus);

  // Nota: O i18n do CAD Viewer não é registrado globalmente para evitar conflitos
  // com o vue-i18n já configurado no projeto
});
