<template>
  <div  class="preloader-background center-align"  style="display: none;margin: 20px 0;">
    <div class="preloader-wrapper big active">
      <div class="spinner-layer spinner-green-only">
        <div class="circle-clipper left"><div class="circle"></div></div>
        <div class="gap-patch"><div class="circle"></div></div>
        <div class="circle-clipper right"><div class="circle"></div></div>
      </div>
    </div>
    <p class="grey-text">{{ mensagem }}</p>
  </div>
</template>

<script>
export default {
  name: "Preloader",
  props: {
    mensagem: {
      type: String,
      default: "Carregando..." // valor padrão
    }
  }

};
</script>

<style scoped>
.preloader-background {
  display: flex;
  flex-direction: column; /* força elementos em coluna */
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.541); /* semi-transparente */
  position: fixed;
  z-index: 9999999999;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

</style>