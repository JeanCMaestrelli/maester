<template>
  <footer class="page-footer z-depth-5">
    <div class="footer-content">
      <!-- Slot opcional para links ou ícones -->
      <slot name="links"></slot>

      <!-- Texto padrão alinhado à direita -->
      <div id="footer-copyright">
        © {{ year }} Desenvolvido por <b>SFWI Tecnologia</b>.
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "Rodape",
  computed: {
    year() {
      return new Date().getFullYear();
    }
  }
};
</script>

<style scoped>
.page-footer {
  background-color: #179c47;
  color: #fff;
  height: 80px;
  display: flex;
  align-items: center;
}

.footer-content {
  display: flex;
  justify-content: flex-end; /* empurra conteúdo para a direita */
  align-items: center;
  width: 100%;
  padding: 0 20px;
}

#footer-copyright {
  font-size: 12px;
}

@media only screen and (max-width: 601px) {
  .footer-content {
    justify-content: center; /* em telas pequenas centraliza */
    text-align: center;
  }
  #footer-copyright {
    font-size: 10px;
  }
}
</style>