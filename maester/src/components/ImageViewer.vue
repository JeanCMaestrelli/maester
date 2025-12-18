<template>
  <div class="imagem-container">
    <div class="zoom-controls">
      <a class="btn-floating btn-small blue" @click="zoomIn">
        <i class="material-icons">zoom_in</i>
      </a>

      <a class="btn-floating btn-small blue" @click="zoomOut">
        <i class="material-icons">zoom_out</i>
      </a>

      <a class="btn-floating btn-small grey darken-2" @click="resetZoom">
        <i class="material-icons">refresh</i>
      </a>

      <a class="btn-floating btn-small blue" @click="abrirTelaCheia">
        <i class="material-icons">fullscreen</i>
      </a>
    </div>

    <img
      :src="src"
      class="imagem-visualizacao"
      draggable="false"
      :style="{
        transform:
          'translate(calc(-50% + ' +
          imgPosX +
          'px), calc(-50% + ' +
          imgPosY +
          'px)) scale(' +
          zoom +
          ')'
      }"
      @mousedown="startDrag"
      @mousemove="onDrag"
      @mouseup="stopDrag"
      @mouseleave="stopDrag"

      @touchstart="startTouch"
      @touchmove="onTouch"
      @touchend="stopTouch"
    />
  </div>
</template>

<script>
export default {
  name: "ImageViewer",
  props: {
    src: { type: String, required: true },
    resetToken: { type: Number, default: 0 }
  },


  data() {
    return {
      zoom: 1.2,
      zoomMin: 0.5,
      zoomMax: 3,
      zoomStep: 0.2,

      dragging: false,
      dragStartX: 0,
      dragStartY: 0,
      imgPosX: 0,
      imgPosY: 0,

      touchStartX: 0,
      touchStartY: 0
    };
  },

  watch: {
    resetToken() {
      // toda vez que o pai mudar o resetToken, reseta tudo
      this.resetZoom();
      this.limitarArraste();
    }
  },

  mounted() {

    this.resetZoom();

    window.addEventListener("mouseup", this.stopDrag);

    const img = this.$el.querySelector(".imagem-visualizacao");
    img.onload = () => {
      this.limitarArraste();
    };
  },

  beforeDestroy() {
    window.removeEventListener("mouseup", this.stopDrag);
  },

  methods: {
    zoomIn() {
      if (this.zoom < this.zoomMax) {
        this.zoom += this.zoomStep;
        this.limitarArraste();
      }
    },

    zoomOut() {
      if (this.zoom > this.zoomMin) {
        this.zoom -= this.zoomStep;
        this.limitarArraste();
      }
    },

    resetZoom() {
        console.log("reset ....")
      this.zoom = 1.2;
      this.imgPosX = 0;
      this.imgPosY = 0;
    },

    abrirTelaCheia() {
      const img = this.$el.querySelector(".imagem-visualizacao");
      if (img.requestFullscreen) img.requestFullscreen();
    },

    startDrag(event) {
      if (this.zoom <= 1.2 || event.button !== 0) return;
      this.dragging = true;
      this.dragStartX = event.clientX - this.imgPosX;
      this.dragStartY = event.clientY - this.imgPosY;
    },

    onDrag(event) {
      if (!this.dragging || event.buttons === 0) {
        this.dragging = false;
        return;
      }

      this.imgPosX = event.clientX - this.dragStartX;
      this.imgPosY = event.clientY - this.dragStartY;

      this.limitarArraste();
    },

    stopDrag() {
      this.dragging = false;
    },

    startTouch(event) {
      if (this.zoom <= 1.2) return;

      const touch = event.touches[0];
      this.dragging = true;
      this.touchStartX = touch.clientX - this.imgPosX;
      this.touchStartY = touch.clientY - this.imgPosY;
    },

    onTouch(event) {
      if (!this.dragging) return;

      const touch = event.touches[0];
      this.imgPosX = touch.clientX - this.touchStartX;
      this.imgPosY = touch.clientY - this.touchStartY;

      this.limitarArraste();
    },

    stopTouch() {
      this.dragging = false;
    },

    limitarArraste() {
      const container = this.$el.querySelector(".imagem-container");
      const img = this.$el.querySelector(".imagem-visualizacao");

      if (!container || !img) return;

      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;

      const imgWidth = img.clientWidth * this.zoom;
      const imgHeight = img.clientHeight * this.zoom;

      const limiteX = Math.max(0, (imgWidth - containerWidth) / 2);
      const limiteY = Math.max(0, (imgHeight - containerHeight) / 2);

      this.imgPosX = Math.min(limiteX, Math.max(-limiteX, this.imgPosX));
      this.imgPosY = Math.min(limiteY, Math.max(-limiteY, this.imgPosY));
    }
  }
};
</script>

<style scoped>
.imagem-container {
  position: relative;
  width: 100%;
  height: calc(90vh - 120px);
  background: inherit;
  overflow: hidden;
}

.imagem-visualizacao {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 420px;
  height: 520px;
  object-fit: contain;
  background-color: inherit;
  touch-action: none;
  transform-origin: center center;
}
.zoom-controls {
  position: absolute;
  bottom: 20px;
  right: 20px;
  display: flex;
  gap: 12px;
  z-index: 50;
}
</style>