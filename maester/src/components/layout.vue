<template>
  <div class="layout">
    <Loading />
    <Cabecalho />

    <main>
      <div class="container z-depth-1">
        <!-- Área rolável interna -->
        <div id="container-inner" class="container-inner">
          <slot />
        </div>
        <!-- Botão sobre o container -->
        <div class="fixed-action-btn inside-container">
          <a class="btn-floating green modal-trigger" href="#modalCadastro">
            <i class="material-icons">add</i>
          </a>
        </div>
      </div>
    </main>

    <Rodape />
  </div>
</template>

<script>
import Cabecalho from "../components/header.vue";
import Rodape from "../components/footer.vue";
import Loading from "../components/Preloader.vue";

export default {
  name: "Layout",
  components: { Cabecalho, Rodape, Loading }
};
</script>

<style scoped>

:root {
  --header-height: 80px;   /* altura aproximada do Cabecalho */
  --footer-height: 60px;   /* altura aproximada do Rodape */
  --container-margin: 50px; /* soma das margens superior/inferior */
}

.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh; /* ocupa toda a altura da janela */
}

main {
  flex: 1; /* empurra o footer para baixo */
  display: flex;
  justify-content: center;
  padding: 0 2%;
}

.container {
  position: relative;
  min-width: 85%;
  max-width: 1200px;
  margin-top: 25px;
  margin-bottom: 25px;
  border-radius: 8px;
  padding: 2%;
  display: flex;
  flex-direction: column;
  height: calc(100vh - 200px); 
  /* altura fixa: viewport menos header+footer+margin */
}

.container-inner {
  flex: 1;
  min-height: 0;     /* chave para scroll funcionar dentro do flex */
  overflow-y: auto;  /* só o inner rola */
}

.container-inner {
  overflow-y: auto;
  max-height: 80vh; /* controla a altura visível */
  scroll-behavior: smooth; /* rolagem suave */
}

/* Estilizando a barra de rolagem (funciona em navegadores baseados em WebKit) */
.container-inner::-webkit-scrollbar {
  width: 8px;
}

.container-inner::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

.container-inner::-webkit-scrollbar-thumb {
  background: #179c47;
  border-radius: 4px;
}

.container-inner::-webkit-scrollbar-thumb:hover {
  background: #106c32;
}

.fixed-action-btn.inside-container {
  position: absolute;
  bottom: 20px;
  right: 20px;
  z-index: 1000;
}

@media only screen and (max-width: 600px) {
  .fixed-action-btn.inside-container {
    bottom: 40px;
    right: 10px;
  }
}

</style>