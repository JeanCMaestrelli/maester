<template>
  <header>
    <div class="navbar-fixed">
      <nav>
        <div class="nav-wrapper z-depth-3">
          <div class="nav-content">
            <!-- Logo sempre à esquerda -->
            <img id="logoAp" src="/vite.svg" alt="Logo Maester" />

            <!-- Nome sempre à direita -->
            <span id="tituloNav">Maester</span>

            <!-- Slot para ações extras -->
            <slot name="actions"></slot>

          </div>
        </div>
      </nav>
    </div>
  </header>
</template>

<script>
export default {
  name: "Cabecalho"
};
</script>

<style scoped>
.nav-wrapper {
  background-color: #179c47;
}

.nav-content {
  display: flex;
  align-items: center;
  justify-content: space-between; /* separa logo e título */
  padding: 0 15px;
}

#logoAp {
  width: 50px;
}

#tituloNav {
  font-size: 30px;
  font-weight: bold;
}

/* Responsivo */
@media only screen and (max-width: 992px) {
  #tituloNav {
    font-size: 25px;
  }
}
@media only screen and (max-width: 601px) {
  #logoAp {
    max-width: 100px;
  }
  #tituloNav {
    font-size: 18px;
  }
}
</style>