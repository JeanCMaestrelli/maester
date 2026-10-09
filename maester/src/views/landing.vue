<template>
  <Layout>
    <!-- Header fixo com filtro -->
    <div class="header-fixed">
      <h4 class="center">Cadastros</h4>
      <div class="divider" style="height: 10px; width: 95%; margin: auto;"></div>
      <br>

      <div class="row">
        <div class="input-field col s12 m6 l4">
          <input v-model="busca" type="text" placeholder="Buscar por nome ou email" />
        </div>

        <div class="input-field col s12 m6 l4">
          <select v-model="filtroRespondido">
            <option value="">Todos</option>
            <option value="true">Respondidos</option>
            <option value="false">Pendentes</option>
          </select>
          <label>Filtrar por Status</label>
        </div>
      </div>
    </div>

    <!-- Cards filtrados e paginados -->
    <div class="row">
      <div class="col s12 m6 l4" v-for="(item, index) in cadastrosVisiveis" :key="item.id || index">
        <div class="card z-depth-1 hoverable">
          <div class="card-content">
            <span
              v-if="item.respondido"
              class="new badge green"
              data-badge-caption="Respondido"
            ></span>
            <span
              v-else
              class="new badge red"
              data-badge-caption="Pendente"
            ></span>
            <span
              v-if="item.coleta_Dados && !item.respondido"
              class="new badge blue"
              data-badge-caption="Coleta em Andamento"
            ></span>
            <span
              v-else-if="item.coleta_Dados && item.respondido"
              class="new badge green"
              data-badge-caption="Coleta Concluída"
            ></span>
             <span
              v-else
              class="new badge red"
              data-badge-caption="Coleta Não Iniciada"
            ></span>

            <!-- Avatar -->
            <div class="circle avatar">
              {{ (item.nome || '').charAt(0).toUpperCase() }}
            </div>

            <!-- Nome -->
            <span class="card-title">{{ item.nome }} {{ item.sobrenome }}</span>

            <!-- Informações -->
            <p><i class="material-icons tiny">email</i> {{ item.email }}</p>
            <p><i class="material-icons tiny">phone</i> {{ $filters.formatCelular(item.celular) }}</p>
            <p class="grey-text">
              Cadastrado em: {{ $filters.formatarData(item.dataCadastro) }}
            </p>
            <p class="grey-text">
              Inicio Coleta em: {{ $filters.formatarData(item.data_Inicio_Coleta) }}
            </p>
            <p class="grey-text">
              Respondido em: {{ $filters.formatarData(item.dataResposta) }}
            </p>
          </div>

          <!-- Ações -->
          <div class="card-action">
            <a href="#" @click.prevent="abrirModalEdicao(index)">Editar</a>
            <a href="#" @click.prevent="removerCadastro(item.id, index)" class="red-text">Excluir</a>
            <a v-if="!item.coleta_Dados && !item.respondido" href="#" @click.prevent="iniciarColetaDados(item)" class="green-text">Iniciar</a>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Novo Cadastro -->
    <div id="modalCadastro" class="modal">
      <div class="modal-content">
        <h5 class="center">Novo Cadastro</h5>
        <div class="divider" style="height: 10px; width: 95%; margin: auto;"></div>
        <br>

        <form @submit.prevent="adicionarCadastro">
          <div class="input-field">
            <input v-model="novo.nome" type="text" required />
            <label>Nome</label>
          </div>

          <div class="input-field">
            <input v-model="novo.sobrenome" type="text" required />
            <label>Sobrenome</label>
          </div>

          <div class="input-field">
            <input v-model="novo.email" type="email" required />
            <label>Email</label>
          </div>

          <div class="input-field">
            <input
              v-model="novo.celular"
              v-mask="'+55 (00) 00000-0000'"
              type="tel"
              required
              data-mask-keep="true"
            />
            <label>Celular</label>
          </div>

          <br>

          <button type="submit" class="btn waves-effect waves-light right">Salvar</button>


          <br /><br />
        </form>
      </div>
    </div>

    <!-- Modal Edição -->
    <div id="modalEdicao" class="modal">
      <div class="modal-content modal-edicao-content">

        <!-- Header fixo -->
        <div class="modal-edicao-header">
          <h5 class="center">Editar Dados do Cadastro</h5>
          <div class="divider"></div>
        </div>

        <!-- Body rolável -->
        <div class="modal-edicao-body">
          <form id="formEdicao" @submit.prevent="salvarEdicao">
            <div class="row">
                <!-- Dados principais -->
                <div class="input-field col s12 m7 l7">
                  <input v-model="edicao.nome" type="text" required />
                  <label class="active">Nome</label>
                </div>
                <div class="input-field col s12 m5 l5">
                  <input v-model="edicao.sobrenome" type="text" required />
                  <label class="active">Sobrenome</label>
                </div>

                <div class="input-field col s12 m4 l4">
                  <input v-model="edicao.rg" v-mask="'00.000.000-0'" type="text" required />
                  <label class="active">RG</label>
                </div>

                <div class="input-field col s12 m4 l4">
                  <input
                    v-model="edicao.cpf"
                    v-mask="'000.000.000-00'"
                    type="text"
                    required
                  />
                  <label class="active">CPF</label>
                </div>

                <div class="input-field col s12 m4 l4">
                  <input v-model="edicao.dataNascimento" type="date" required />
                  <label class="active">Data de Nascimento</label>
                </div>

                <div class="input-field col s12 m8 l8">
                  <input disabled="" v-model="edicao.email" type="email" required />
                  <label class="active">Email</label>
                </div>

                <div class="input-field col s12 m4 l4">
                  <input
                    v-model="edicao.celular"
                    v-mask="'+55 (00) 00000-0000'"
                    type="tel"
                    required
                    disabled=""
                  />
                  <label class="active">Celular</label>
                </div>

                <div class="input-field col s12 m3 l3">
                  <input v-model="edicao.cep" type="text" required v-mask="'00000-000'"/>
                  <label>CEP</label>
                </div>

                <div class="input-field col s12 m9 l9">
                  <input v-model="edicao.rua" type="text" required />
                  <label>Rua</label>
                </div>

                <div class="input-field col s12 m3 l3">
                  <input v-model="edicao.numero" type="text" required />
                  <label>Número</label>
                </div>

                <div class="input-field col s12 m9 l9">
                  <input v-model="edicao.complemento" type="text" />
                  <label>Complemento</label>
                </div>

                <div class="input-field col s12 m4 l4">
                  <input v-model="edicao.bairro" type="text" required />
                  <label>Bairro</label>
                </div>

                <div class="input-field col s12 m6 l6">
                  <input v-model="edicao.cidade" type="text" required />
                  <label>Cidade</label>
                </div>

                <div class="input-field col s12 m2 l2">
                  <input v-model="edicao.estado" type="text" required />
                  <label>Estado</label>
                </div>

            </div>
          
            
          <!-- Imagens / Documentos -->
          <div class="row">
            <div class="col s12">

              <h5 class="center">Documentos</h5>
              <div class="divider" style="height: 10px; width: 95%; margin: auto;"></div>
              <br>
              <div class="document-chips">
                
                <div v-for="img in imagens" :key="img.id" class="chip hoverable">
                  <i class="material-icons left" :class="{
                      'blue-text': img.tipo === 'RG',
                      'green-text': img.tipo === 'CPF',
                      'orange-text': img.tipo === 'COMPROVANTE'
                    }" @click="abrirModalImagem(img.arquivo, img.tipo)" style="cursor:pointer">image</i>

                  {{ img.tipo }}

                  <!-- Botão excluir -->
                  <i
                    class="material-icons right red-text"
                    style="cursor:pointer"
                    @click.stop="excluirImagem(img.id)"
                  >
                    close
                  </i>
                </div>
              </div>

              <br>

              <div style="margin-top: 10px;">
                <button type="button" class="btn blue" @click="abrirModalUpload">Upload de Documento</button>
              </div>

            </div>
          </div>
            <br>

            <!-- Dependentes -->
            <h5 class="center">Dependentes</h5>
            <div class="divider" style="height: 10px; width: 95%; margin: auto;"></div>
            <br>
            <p>
              <label>
                <input type="checkbox" v-model="mostrarDependentes" />
                <span>Possui Dependentes</span>
              </label>
            </p>
            <br>
            <div v-if="mostrarDependentes">


              <div
                v-for="(dep, i) in edicao.lstDependentes"
                :key="dep.id || i"
                class="card-panel grey lighten-4"
              >
                <div class="row valign-wrapper">
                  <div class="col s10">
                    <h6>Dependente {{ i + 1 }}</h6>
                  </div>
                  <div class="col s2 right-align">
                    <a
                      class="btn-floating red waves-effect waves-light btn-small"
                      @click="removerDependente(i)"
                    >
                      <i class="material-icons">close</i>
                    </a>
                  </div>
                </div>

                <div class="input-field">
                  <input v-model="dep.nome" type="text" required />
                  <label class="active">Nome</label>
                </div>

                <div class="input-field">
                  <input
                    v-model="dep.cpf"
                    v-mask="'000.000.000-00'"
                    type="text"
                    required
                  />
                  <label class="active">CPF</label>
                </div>

                <div class="input-field">
                  <input v-model="dep.dataNascimento" type="date" required />
                  <label class="active">Data de Nascimento</label>
                </div>

                <div class="input-field">
                  <select v-model="dep.sexo">
                    <option value="" disabled>Selecione</option>
                    <option value="M">Masculino</option>
                    <option value="F">Feminino</option>
                  </select>
                  <label>Sexo</label>
                </div>

                <div class="input-field">
                  <select v-model="dep.estadoCivil">
                    <option value="" disabled>Selecione</option>
                    <option value="C">Casado(a)</option>
                    <option value="D">Desquitado(a)</option>
                    <option value="I">Divorciado(a)</option>
                    <option value="O">Outros</option>
                    <option value="P">Separado(a)</option>
                    <option value="S">Solteiro(a)</option>
                    <option value="U">União Estável</option>
                    <option value="V">Viúvo(a)</option>
                  </select>
                  <label>Estado Civil</label>
                </div>

                <div class="input-field">
                  <select v-model="dep.grauParentesco">
                    <option value="" disabled>Selecione</option>
                    <option value="1">Filho(a) sem deficiência</option>
                    <option value="3">Filho(a) com deficiência</option>
                    <option value="5">Cônjuge</option>
                    <option value="6">Pai</option>
                    <option value="7">Mãe</option>
                    <option value="8">Sogro(a)</option>
                    <option value="9">Outros</option>
                    <option value="A">Avô(ó)</option>
                    <option value="C">Companheiro(a)</option>
                    <option value="D">Enteado(a)</option>
                    <option value="E">Excluído</option>
                    <option value="G">Ex-cônjuge</option>
                    <option value="I">Irmã(o) Válido</option>
                    <option value="N">Irmã(o) Inválido</option>
                    <option value="P">Ex-companheiro(a)</option>
                    <option value="S">Ex-sogro(a)</option>
                    <option value="T">Neto(a)</option>
                    <option value="X">Ex-enteado(a)</option>
                    <option value="M">Menor pobre</option>
                    <option value="B">Incapaz</option>
                  </select>
                  <label>Grau de Parentesco</label>
                </div>
              </div>

              <div class="center-align" style="margin-top: 15px;">
                <a
                  class="btn-floating green waves-effect waves-light btn-small"
                  @click="adicionarDependente"
                >
                  <i class="material-icons">add</i>
                </a>
              </div>
            </div>

            <br>
            <div class="divider" style="height: 10px; width: 95%; margin: auto;"></div>
            <br/>

            <div class="row">
              <div class="input-field col s6 grey-text">
                  Cadastrado em: {{ $filters.formatarData(edicao.dataCadastro) }}
              </div>
              <div class="input-field col s6 grey-text">
                  Respondido em: {{ $filters.formatarData(edicao.dataResposta) }}
              </div>
                
            </div>
            
          </form>
        </div>

        <!-- Footer fixo -->
        <div class="footerEdicao">
          <button class="btn waves-effect waves-light blue" type="submit" form="formEdicao">
            Atualizar
          </button>
        </div>

      </div>
    </div>

    <!-- Modal de Imagem -->
    <div id="modalImagem" class="modal modal-imagem">
      <div class="modal-content center">

        <!-- Botão fechar flutuante -->
        <a class="btn-floating btn-small waves-effect waves-light red close-btn modal-close">
          <i class="material-icons">close</i>
        </a>

        <h5 class="titulo-imagem">{{ tipoSelecionado }}</h5>

        <div class="imagem-container-landing">
            <ImageViewer v-if="imagemSelecionada" :src="imagemSelecionada" :resetToken="viewerResetToken"/>
        </div>

      </div>
    </div>

    <UploadImagem :cadastroId="edicao.id" @upload-concluido="buscarImagens"/>

  </Layout>
</template>

<script>
import Layout from "../components/layout.vue";
import M from "materialize-css";
import { api } from "../service/apiservice.js";
import IMask from "imask";
import UploadImagem from "../components/UploadImagem.vue";
import ImageViewer from "../components/ImageViewer.vue";


export default {
  name: "Landing",
  components: { 
    Layout ,
    UploadImagem,
    ImageViewer
},

  directives: {
    mask: {
        mounted(el, binding, vnode) {
        const maskOptions = { mask: binding.value };
        const mask = IMask(el, maskOptions);
        mask.on('accept', () => {
          const maskedValue = mask.value;
          vnode.props['onUpdate:modelValue']?.(maskedValue);
        });
      },
      updated(el, binding, vnode) {
        const maskOptions = { mask: binding.value };
        const mask = IMask(el, maskOptions);
        mask.on('accept', () => {
          const maskedValue = mask.value;
          vnode.props['onUpdate:modelValue']?.(maskedValue);
        });
      }
    }
  },

  data() {
    return {
      busca: "",
      mostrarDependentes: false,
      cadastros: [],
      novo: { id: 0, nome: "jean", sobrenome: "teste", email: "contato@example.invalid", celular: "+5541995150599", dataCadastro: "" },
      edicao: {
      id: 0,
      nome: "",
      sobrenome: "",
      rg: "",
      cpf: "",
      cep: "",
      rua: "",
      numero: "",
      complemento: "",
      bairro: "",
      cidade: "",
      estado: "",
      dataNascimento: "",
      lstDependentes: [],
      email: "",
      celular: "",
      dataCadastro: "",
      dataResposta: ""
    },
      editandoIndex: null,
      limite: 6,
      filtroRespondido: "",
      imagens: [],
      imagemSelecionada: null,
      tipoSelecionado: "",
      viewerResetToken: 0,

    };
  },
  computed: {
    cadastrosFiltrados() {
      const busca = this.busca.toLowerCase();

      return this.cadastros.filter((item) => {
        const nomeMatch = item.nome?.toLowerCase().includes(busca);
        const emailMatch = item.email?.toLowerCase().includes(busca);

        const buscaOk = !this.busca || nomeMatch || emailMatch;

        const filtroOk =
          this.filtroRespondido === "" ||
          String(item.respondido) === this.filtroRespondido;

        return buscaOk && filtroOk;
      });
    },

    cadastrosVisiveis() {
      return this.cadastrosFiltrados.slice(0, this.limite);
    }
  },
  methods: {

    validarDocumentos() {
      // Remove tudo que não for número
      const rg = (this.edicao.rg || "").replace(/\D/g, "");
      const cpf = (this.edicao.cpf || "").replace(/\D/g, "");
      const cep = (this.edicao.cep || "").replace(/\D/g, "");

      // Consistência de dígitos
      if (rg.length !== 9) {
        M.toast({ html: "RG deve ter 9 dígitos!", classes: "red" });
        return false;
      }

      if (cpf.length !== 11) {
        M.toast({ html: "CPF deve ter 11 dígitos!", classes: "red" });
        return false;
      }

      if (cep.length !== 8) {
        M.toast({ html: "CEP deve ter 8 dígitos!", classes: "red" });
        return false;
      }

      return true; // tudo ok
    },
    async buscarImagens() {
      if (!this.edicao.id) {
        this.imagens = [];
        return;
      }

      try {
        const response = await api.get(`imagens/cadastro/${this.edicao.id}`);

        if (!response.data.isOk) {
          this.imagens = [];
          return;
        }

        this.imagens = response.data.data || [];

        this.$nextTick(() => {
          M.Tooltip.init(document.querySelectorAll(".tooltipped"));
        });
      } catch (err) {
        console.error(err);
        this.imagens = [];
      }
    },
    abrirModalImagem(arquivo, tipo) {
      let base64 = "";

      // Caso 1: já veio como base64 string
      if (typeof arquivo === "string") {
        base64 = arquivo;
      }

      // Caso 2: veio como array de bytes
      else if (Array.isArray(arquivo)) {
        const binary = new Uint8Array(arquivo).reduce(
          (acc, byte) => acc + String.fromCharCode(byte),
          ""
        );
        base64 = btoa(binary);
      }

      if (!base64) {
        M.toast({ html: "Erro ao processar imagem", classes: "red" });
        return;
      }

      this.imagemSelecionada = `data:image/jpeg;base64,${base64}`;
      this.viewerResetToken++;
      this.tipoSelecionado = tipo;

      const modal = M.Modal.getInstance(document.getElementById("modalImagem"));
      modal.open();
    },
    async excluirImagem(id) {
      if (!confirm("Deseja realmente excluir esta imagem?")) {
        return;
      }

      api.loadingOn();
      try {
        const response = await api.delete(`imagens/${id}`);

        if (!response.data.isOk) {
          M.toast({ html: response.data.error || "Erro ao excluir imagem", classes: "red" });
          return;
        }

        M.toast({ html: "Imagem excluída com sucesso!", classes: "green" });

        await this.buscarImagens();

      } catch (err) {
        console.error(err);
        M.toast({ html: "Erro ao excluir imagem", classes: "red" });
      }
      api.loadingOff();
    },
    abrirModalUpload() {
      const modalUP = M.Modal.getInstance(
        document.getElementById("modalUploadImagem")
      );
      modalUP.open();
    },
    // ---------- DEPENDENTES ----------
    adicionarDependente() {
      this.edicao.lstDependentes.push({
        id: 0,
        nome: "",
        cpf: "",
        dataNascimento: "",
        sexo: "",
        estadoCivil: "",
        grauParentesco: ""
      });

      this.$nextTick(() => {
        this.initMaterializeForm();
      });
    },

    async removerDependente(index) {
      const dependente = this.edicao.lstDependentes[index];
      if (!dependente) return;

      api.loadingOn();

      // Se ainda não existe no banco
      if (!dependente.id || dependente.id === 0) {
        this.edicao.lstDependentes.splice(index, 1);
        api.loadingOff();
        return;
      }

      try {
        const response = await api.delete(`Dependentes/${dependente.id}`);

        if (!response.data.isOk) {
          M.toast({ html: "Erro ao excluir dependente!", classes: "red" });
          api.loadingOff();
          return;
        }

        this.edicao.lstDependentes.splice(index, 1);
        M.toast({ html: "Dependente removido!", classes: "green" });
      } catch (error) {
        console.error(error);
        M.toast({ html: "Erro ao excluir dependente!", classes: "red" });
      }

      api.loadingOff();
    },

    // ---------- MODAL EDIÇÃO ----------
    async abrirModalEdicao(index) {
      this.editandoIndex = index;
      const id = this.cadastros[index].id;

      api.loadingOn();

      try {
        const response = await api.get(`Cadastros/${id}`);

        if (!response.data.isOk || !response.data.data || response.data.data.length === 0) {
          M.toast({ html: "Erro ao carregar cadastro!", classes: "red" });
          api.loadingOff();
          return;
        }

        const cadastro = response.data.data[0];

        cadastro.celular = api.formatCelular(cadastro.celular);

        this.edicao = {
          ...cadastro,
          dataNascimento: cadastro.dataNascimento
            ? cadastro.dataNascimento.substring(0, 10)
            : "",
          lstDependentes: (cadastro.lstDependentes || []).map((dep) => ({
            ...dep,
            dataNascimento: dep.dataNascimento ? dep.dataNascimento.substring(0, 10) : ""
          }))
        };

        this.mostrarDependentes = this.edicao.lstDependentes.length > 0;

        await this.buscarImagens();

        const modal = M.Modal.getInstance(document.getElementById("modalEdicao"));
        modal.open();

        this.$nextTick(() => {
          this.scrollModalEdicaoToTop();
          this.monitorarScrollModalEdicao();
          this.initMaterializeForm();
        });
      } catch (error) {
        console.error(error);
        M.toast({ html: "Erro ao buscar dados!", classes: "red" });
      }

      api.loadingOff();
    },

    async salvarEdicao() {
      
      if (this.editandoIndex === null) return;
      
      if (!this.validarDocumentos()) {
        return; // interrompe se inválido
      }


      api.loadingOn();

      try {

        const agora = new Date();
        var aux = new Date().toISOString();
        agora.setMinutes(agora.getMinutes() - agora.getTimezoneOffset());// Corrige para o fuso local

        this.edicao.celular = this.edicao.celular.replace(/\D/g, ''); // Remove formatação

        const cadastroEditado = {
          ...this.edicao,
          dataCadastro: this.cadastros[this.editandoIndex].dataCadastro,
          dataResposta: agora.toISOString(),
          respondido: true
        };

        const response = await api.put(`Cadastros/${cadastroEditado.id}`, cadastroEditado);

        if (!response.data.isOk) {
          M.toast({ html: "Erro ao atualizar cadastro!", classes: "red" });
          api.loadingOff();
          return;
        }

        cadastroEditado.dataResposta = aux;
        this.cadastros.splice(this.editandoIndex, 1, cadastroEditado);

        M.toast({ html: "Cadastro atualizado!", classes: "blue" });

        this.editandoIndex = null;
        const modal = M.Modal.getInstance(document.getElementById("modalEdicao"));
        modal.close();

      } catch (error) {
        console.error(error);
        M.toast({ html: "Erro ao salvar edição!", classes: "red" });
      }

      api.loadingOff();
    },

    // ---------- CRUD PRINCIPAL ----------
    async adicionarCadastro() {
      
      const celular = (this.novo.celular || "").replace(/\D/g, "");
      if (celular.length !== 13) {
        M.toast({ html: "Celular deve ter 13 dígitos (incluindo DDD e código do país)!", classes: "red" });
        return false;
      }

      api.loadingOn();

      try {

        const agora = new Date();
        agora.setMinutes(agora.getMinutes() - agora.getTimezoneOffset());// Corrige para o fuso local

        this.novo.dataCadastro = agora.toISOString();

        this.novo.celular = this.novo.celular.replace(/\D/g, ''); // Remove formatação

        const response = await api.post("Cadastros", this.novo);

        if (response.status === 401) {
          M.toast({
            html: "O seu tempo logado expirou, faça o login novamente!",
            classes: "red"
          });
          this.$router.push({ path: "/" });
          api.loadingOff();
          return;
        }

        if (!response.data.isOk) {
          M.toast({
            html: response.data.error || "Erro ao adicionar cadastro!",
            classes: "red"
          });
          api.loadingOff();
          return;
        }

        const idcadastro = response.data.data[0];
        this.novo.id = idcadastro;

        this.cadastros.push(this.novo);

        this.novo = { id: 0, nome: "", email: "", celular: "", dataCadastro: "" };

        M.toast({ html: "Cadastro adicionado!", classes: "green" });

        this.carregarCadastros();

        const modal = M.Modal.getInstance(document.getElementById("modalCadastro"));
        modal.close();

      } catch (error) {
        console.error(error);
        M.toast({ html: "Erro ao comunicar com o servidor!", classes: "red" });
      } finally {
        api.loadingOff();
      }
    },

    async removerCadastro(id, index) {
      if (!confirm("Tem certeza que deseja excluir este cadastro?")) {
        return;
      }

      api.loadingOn();

      try {
        const response = await api.delete(`Cadastros/${id}`);

        if (!response.data.isOk) {
          M.toast({ html: "Erro ao excluir cadastro!", classes: "red" });
          api.loadingOff();
          return;
        }

        this.cadastros.splice(index, 1);
        M.toast({ html: "Cadastro excluído com sucesso!", classes: "green" });
      } catch (error) {
        console.error(error);
        M.toast({ html: "Erro ao excluir cadastro!", classes: "red" });
      }

      api.loadingOff();
    },

    async iniciarColetaDados(item) {

          if (!confirm("Tem certeza que deseja iniciar a coleta dos dados?")) {
            return;
          }

          try 
          {
            api.loadingOn();
            //const webhookUrl = "http://localhost:5678/webhook-test/recebermsg";
            const webhookUrl = "http://localhost:5678/webhook/recebermsg";
            // Monta o header Basic Auth (username:password em base64)
            const basicAuth = btoa("maester:maester");

            const response = await api.postnoheader(webhookUrl, item, {
              headers: {
                "Authorization": `Basic ${basicAuth}`,
                "Content-Type": "application/json"
              }
            });

            this.carregarCadastros();
            api.loadingOff();

            if (response && response.status === 200) {
              M.toast({ html: "Coleta de dados iniciada com sucesso!", classes: "green" });
            } else {
              M.toast({ html: "Erro ao iniciar a coleta de dados", classes: "red" });
            }

      } catch (error) {
        this.carregarCadastros();
        api.loadingOff();
        console.error("Falha ao enviar item:", error);
        M.toast({ html: "Erro ao enviar item para a coleta de dados", classes: "red" });
      }
      
    },

    // ---------- LISTAGEM / SCROLL ----------
    async handleScroll(event) {
      const el = event.target;
      const bottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;

      if (bottom && this.limite < this.cadastrosFiltrados.length) {
        api.loadingOn();
        await new Promise((resolve) => setTimeout(resolve, 800));
        this.limite += 3;
        api.loadingOff();
      }
    },

    async carregarCadastros() {
      api.loadingOn();
      try {
        const response = await api.get("Cadastros");
        this.cadastros = response.data.data || [];
      } catch (error) {
        console.log(error);
        M.toast({ html: "Erro ao carregar cadastros", classes: "red" });
      } finally {
        api.loadingOff();
      }
    },

    // ---------- MATERIALIZE HELPERS ----------
    initMaterializeForm() {
      M.updateTextFields();
      M.FormSelect.init(document.querySelectorAll("select"));

      // Reaplica máscara nos inputs com v-mask
      this.$nextTick(() => {
        document.querySelectorAll("[v-mask]").forEach((el) => {
          const maskOptions = { mask: el.getAttribute("v-mask").replace(/'/g, "") };
          IMask(el, maskOptions);
        });
      });
    },

    initMaterializeBase() {

      // Inicializa apenas as modais do Landing
      const modaisLanding = document.querySelectorAll("#modalCadastro, #modalEdicao, #modalImagem");
      M.Modal.init(modaisLanding);
      this.initMaterializeForm();

      const container = document.getElementById("container-inner");
      if (container) {
        container.addEventListener("scroll", this.handleScroll);
      }
      
    },

    destroyScrollListener() {
      const container = document.getElementById("container-inner");
      if (container) {
        container.removeEventListener("scroll", this.handleScroll);
      }
    },

    scrollModalEdicaoToTop() {
      const body = document.querySelector("#modalEdicao .modal-edicao-body");
      if (body) body.scrollTop = 0;
    },

    monitorarScrollModalEdicao() {

      const body = document.querySelector("#modalEdicao .modal-edicao-body");
      const header = document.querySelector("#modalEdicao .modal-edicao-header");

      if (!body || !header) return;

      body.addEventListener("scroll", () => {
        if (body.scrollTop > 5) {
          header.classList.add("sombra");
        } else {
          header.classList.remove("sombra");
        }
      });
    },

  },
  async mounted() {
    this.initMaterializeBase();
    await this.carregarCadastros();
  },

  beforeUnmount() {
    this.destroyScrollListener();
  }
};
</script>

<style scoped>

/*#### MODAL EDIÇÃO ####*/

.header-fixed {
  position: sticky;
  top: 0;
  background: #fff;
  z-index: 10;
  padding-bottom: 10px;
  margin-top: -25px;
}

/* Sombra suave quando o usuário rolar */
.modal-edicao-header.sombra {
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.253);
  transition: box-shadow .25s ease;
}

/* Impede scroll na modal inteira */
#modalEdicao.modal {
  overflow: visible !important; /* antes estava hidden */
}

  
#modalEdicao .modal-content {
  display: flex;
  flex-direction: column;
  max-height: 70vh; /* limite, mas permite crescer */
  padding: 0 !important;
}


.modal-edicao-header {
  position: sticky;
  top: 0;
  background: #fff;
  z-index: 20;
  padding: 20px 24px 10px 24px;
  border-bottom: 1px solid #ddd;
}

.modal-edicao-body {
  flex: 1;              /* ocupa espaço entre header e footer */
  min-height: 0;        /* evita que o flex bloqueie o scroll */
  overflow-y: auto;     /* ativa rolagem interna */
  padding: 20px 24px;
}



.footerEdicao {
  flex-shrink: 0;       /* impede que o footer cresça */
  background: #fff;
  border-top: 1px solid #ddd;
  padding: 12px 20px;
  display: flex;
  justify-content: flex-end;
}




.modal-edicao-header .divider {
  height: 8px;
  width: 95%;
  margin: 10px auto 0 auto;
}


#modalEdicao .modal-footer {
  height: auto !important;   /* evita altura gigante */
  padding: 12px 20px !important;
  display: flex;
  justify-content: flex-end; /* botão alinhado à direita */
  border-top: 1px solid #ddd;
}

.chip i.right {
  margin-left: 8px;
  font-size: 18px;
  opacity: 0.7;
  transition: opacity .2s ease;
}

.chip i.right:hover {
  opacity: 1;
}
.document-chips {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 10px;
}

.chip {
  cursor: pointer;
  transition: transform 0.15s ease;
}

.chip:hover {
  transform: scale(1.05);
}


/*#### LANDING ####*/
.avatar {
  width: 50px;
  height: 50px;
  background-color: #179c47;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  margin-bottom: 10px;
  font-size: 18px;
}

/*#### MODAL IMAGEM ####*/

/* Modal de visualização */
.modal-imagem {
  background: rgba(0, 0, 0, 0.9) !important;
  max-width: 90vw !important;
  max-height: 90vh !important;
  border-radius: 12px;
  animation: fadeIn .25s ease-out;
  overflow: hidden !important;
  width: 75%;
}

/* Conteúdo sem scroll externo */
.modal-imagem .modal-content {
  padding: 0 !important;
  overflow: hidden !important;
  position: relative;
}

/* Animação */
@keyframes fadeIn {
  from { opacity: 0; transform: scale(.95); }
  to { opacity: 1; transform: scale(1); }
}

/* Título */
.titulo-imagem {
  color: #fff;
  margin: 20px 0 10px 0;
  font-weight: 500;
}

/* Botão fechar */
.close-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 50;
  transform: scale(0.9);
}

/* Container da imagem */
.imagem-container-landing {
  display: flex;
  justify-content: center;
  align-items: center;
  height: calc(90vh - 120px);
}


/* Imagem */
.imagem-visualizacao {
   width: 420px; 
  height: 520px;
  object-fit: contain;
  border-radius: 12px;
  background: #111;
  padding: 12px;
  box-shadow: 0 4px 18px rgba(0,0,0,0.35);
  transition: transform .25s ease;
  touch-action: none;
}
.imagem-visualizacao:hover {
  transform: scale(1.03);
}

</style>