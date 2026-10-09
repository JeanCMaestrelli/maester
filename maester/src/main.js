
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'materialize-css/dist/css/materialize.css'
import 'material-design-icons/iconfont/material-icons.css'
import Toast from "vue-toastification";
import "vue-toastification/dist/index.css";

const app = createApp(App);
app.use(router);
app.use(Toast,{
    transition: "Vue-Toastification__fade",
    maxToasts: 20,
    newestOnTop: true,
    timeout: 7000,
    position: "top-center"
  });

app.config.globalProperties.$filters = {
  formatarData(value) {
    if (!value) return "";
    const d = new Date(value);

    const data = d.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });

    const hora = d.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit"
    });

    return `${data} ${hora}`;
  },
  formatCelular(celular) 
  {
      // remove tudo que não for número
      celular = celular.replace(/\D/g, '');

      // separa partes: DDI (55), DDD (41), número
      const ddi = celular.substring(0, 2);
      const ddd = celular.substring(2, 4);
      const parte1 = celular.substring(4, 9);
      const parte2 = celular.substring(9);

      return `+${ddi} (${ddd}) ${parte1}-${parte2}`;
  }

};

app.mount('#app');