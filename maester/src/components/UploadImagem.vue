<template>
  <div id="modalUploadImagem" class="modal">
    <div class="modal-content">
      <h5 class="center">Enviar Documento</h5>
      <div class="divider" style="height: 10px; width: 95%; margin: auto;"></div>
      <br>

      <div class="row">
        <!-- Select do tipo -->
        <div class="input-field col s12 m6 l3">
          <select id="docs" v-model="tipoSelecionado">
            <option value="" disabled>Selecione o tipo</option>
            <option value="RG">RG</option>
            <option value="CPF">CPF</option>
            <option value="CNH-FRENTE">CNH-Frente</option>
            <option value="CNH-VERSO">CNH-Verso</option>
            <option value="RESERVISTA">Reservista</option>
            <option value="COMPROVANTE">Comprovante de Residência</option>
          </select>
          <label>Tipo de Documento</label>
        </div>

        <!-- Input file -->
        <div class="file-field input-field col s12 m6 l9">
            <div class="btn blue btn-small-upload">
                <span>Selecionar</span>
                <input type="file" @change="onFileChange" />
            </div>

            <div class="file-path-wrapper">
                <input class="file-path validate" type="text" placeholder="Escolha uma imagem" />
            </div>
        </div>
      </div>

      <!-- Preview -->
      <div v-if="preview" class="center">
        <img :src="preview" class="preview-img z-depth-2" />
      </div>

      <br>

      <button
        class="btn waves-effect waves-light right"
        :disabled="!preview || !tipoSelecionado || enviando"
        @click.stop="enviar"
        >
        <span v-if="!enviando">Enviar</span>
        <span v-else>Enviando...</span>
      </button>

      <br><br>
    </div>
  </div>
</template>

<script>
import M from "materialize-css";
import { api } from "../service/apiservice.js";

export default {
  name: "ComponenteUploadImagem",

  props: {
    cadastroId: { type: Number, required: true }
  },

  data() {
    return {
      tipoSelecionado: "",
      preview: null,
      base64: null,
      enviando: false
    };
  },

  methods: {
    onFileChange(event) {
      const file = event.target.files[0];
      if (!file) return;

      const reader = new FileReader();

      reader.onload = () => {
        this.base64 = reader.result;
        this.preview = reader.result;
      };

      reader.readAsDataURL(file);
    },

    async enviar() {
      this.enviando = true;

      try {
        const payload = {
          cadastroId: this.cadastroId,
          tipo: this.tipoSelecionado,
          base64: this.base64
        };

        const response = await api.post("imagens", payload);

        if (!response.data.isOk) {
          M.toast({ html: response.data.error, classes: "red" });
          this.enviando = false;
          return;
        }

        M.toast({ html: "Imagem enviada!", classes: "green" });

        this.$emit("upload-concluido");

        const modal = M.Modal.getInstance(
          document.getElementById("modalUploadImagem")
        );
        modal.close();

        // Limpa estado
        this.preview = null;
        this.base64 = null;
        this.tipoSelecionado = "";
        this.enviando = false;

        // Limpa input file
        const fileInput = document.querySelector("#modalUploadImagem input[type='file']");
        if (fileInput) fileInput.value = "";

      } catch (err) {
        console.error(err);
        M.toast({ html: "Erro ao enviar imagem", classes: "red" });
      } finally {
        this.enviando = false;
      }
    },

    initMaterialize() {
      this.$nextTick(() => {
        M.FormSelect.init(document.querySelectorAll("select"));
        M.updateTextFields();
      });
    },

    resetarCampos() 
    {
        this.tipoSelecionado = "";
        this.preview = null;
        this.base64 = null;

        // limpa input file real
        const fileInput = document.querySelector("#modalUploadImagem input[type='file']");
        if (fileInput) fileInput.value = "";

        // limpa o campo visível do Materialize
        const filePath = document.querySelector("#modalUploadImagem .file-path");
        if (filePath) filePath.value = "";

        // reinicializa selects e labels
        this.$nextTick(() => {
            M.FormSelect.init(document.querySelectorAll("select"));
            M.updateTextFields();
        });
    }
  },

  
  mounted() {
const modal = document.getElementById("modalUploadImagem");

  M.Modal.init(modal, {
    onOpenEnd: () => {
      // Inicializa o select só depois da modal abrir
      const elems = document.querySelectorAll('#modalUploadImagem select');
      M.FormSelect.init(elems, {
        dropdownOptions: {
          container: document.body,
          coverTrigger: false
        }
      });
      M.updateTextFields();
    },
    onCloseEnd: () => this.resetarCampos()
  });

  }
};
</script>

<style scoped>
.preview-img {
  max-width: 220px;
  max-height: 220px;
  border-radius: 10px;
  margin-top: 15px;
  object-fit: cover;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}
.btn-small-upload {
  height: 32px !important;
  line-height: 32px !important;
  padding: 0 12px !important;
  font-size: 0.85rem !important;
}

.file-field .btn-small-upload {
  margin-top: 10px !important;
}

.btn-small-upload span {
  line-height: 32px !important;
}
.dropdown-content {
  z-index: 9999 !important; /* garante que o menu fique acima da modal */
}

</style>