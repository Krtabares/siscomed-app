<template>
  <v-container>
    <v-form @submit.prevent="registerUser">
      <v-card class="pa-6 rounded-lg elevation-4">
        <v-card-title class="text-h6 font-weight-bold">Registro de Usuario</v-card-title>

        <v-card-text>
          <!-- Nombre -->
          <v-text-field
            v-model="user.nombre"
            label="Nombre completo"
            outlined
            dense
            required
          >
            <template v-slot:append-inner>
              <i class="fas fa-user text-gray-600"></i>
            </template>
          </v-text-field>

          <v-text-field
              v-model="user.email"
              label="Correo electrónico"
              outlined
              dense
              required
            >
            <template v-slot:append-inner>
              <i class="fas fa-envelope text-gray-600"></i>
            </template>
          </v-text-field>

          <!-- Tipo Usuario -->
          <v-select
            v-model="user.tipoUsuario"
            label="Tipo de Usuario"
            :items="['Representante', 'Niño']"
            outlined
            dense
            required
          >
            <template v-slot:append-inner>
              <i class="fas fa-users text-gray-600"></i>
            </template>
          </v-select>

          <!-- Código QR -->
          <v-text-field
            v-model="user.codigoQR"
            label="Código QR"
            outlined
            dense
            required
          >
            <template v-slot:append-inner>
              <i class="fas fa-qrcode text-gray-600"></i>
            </template>
          </v-text-field>

          <!-- Estado Activo -->
          <v-switch
            v-model="user.activo"
            label="¿Activo?"
            inset
            color="primary"
          ></v-switch>

          <!-- Campos si es niño -->
          <template v-if="user.tipoUsuario === 'Niño'">
            <v-text-field
              v-model="user.email"
              label="Correo del representante"
              outlined
              dense
            >
              <template v-slot:append-inner>
                <i class="fas fa-envelope text-gray-600"></i>
              </template>
            </v-text-field>

            <v-text-field
              v-model="user.representante"
              label="Nombre del representante"
              outlined
              dense
            >
              <template v-slot:append-inner>
                <i class="fas fa-user-friends text-gray-600"></i>
              </template>
            </v-text-field>
          </template>

          <!-- Representados si es representante -->
          <template v-if="user.tipoUsuario === 'Representante'">
            <v-divider class="my-4"></v-divider>
            <v-card-title class="text-subtitle-1">Hijos Asociados</v-card-title>

            <v-data-table
              :headers="headers"
              :items="user.hijos"
              dense
              class="elevation-1"
              hide-default-footer
              :items-per-page="5"
            >
              <template v-slot:item.acciones="{ item, index }">
                <v-btn icon small @click="abrirModalEditarHijo(index)">
                  <i class="fas fa-edit text-blue-600"></i>
                </v-btn>
                <v-btn icon small @click="removerHijo(index)">
                  <i class="fas fa-trash-alt text-red-600"></i>
                </v-btn>
              </template>
            </v-data-table>

            <v-btn
              color="primary"
              class="mt-3"
              block
              @click="abrirModalAgregarHijo"
            >
              Agregar Niño
            </v-btn>
          </template>

          <!-- Contraseña -->
          <v-text-field
            v-model="user.password"
            label="Contraseña"
            type="password"
            outlined
            dense
            required
          >
            <template v-slot:append-inner>
              <i class="fas fa-lock text-gray-600"></i>
            </template>
          </v-text-field>

          <!-- Teléfono -->
          <v-text-field
            v-model="user.telefono"
            label="Teléfono"
            outlined
            dense
          >
            <template v-slot:append-inner>
              <i class="fas fa-phone text-gray-600"></i>
            </template>
          </v-text-field>

          <!-- Dirección -->
          <v-text-field
            v-model="user.direccion"
            label="Dirección"
            outlined
            dense
          >
            <template v-slot:append-inner>
              <i class="fas fa-map-marker-alt text-gray-600"></i>
            </template>
          </v-text-field>
        </v-card-text>

        <v-card-actions>
          <v-btn color="success" block @click="registerUser">
            Registrar
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-form>

    <!-- Modal Hijos -->
    <v-dialog v-model="dialogHijo" max-width="500px">
      <v-card>
        <v-card-title class="text-h6 font-weight-bold">
          {{ editandoHijo !== null ? "Editar Niño" : "Agregar Niño" }}
        </v-card-title>

        <v-card-text>
          <v-text-field
            v-model="hijoForm.nombre"
            label="Nombre del niño"
            outlined
            dense
          ></v-text-field>
          <v-text-field
            v-model="hijoForm.email"
            label="Correo del niño"
            outlined
            dense
          ></v-text-field>
          <v-text-field
            v-model="hijoForm.codigoQR"
            label="Código QR"
            outlined
            dense
          ></v-text-field>
        </v-card-text>

        <v-card-actions>
          <v-btn text @click="cerrarModalHijo">Cancelar</v-btn>
          <v-btn color="success" @click="guardarHijo">Guardar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
import api from '@/services/axios'

export default {
  name: 'Register',
  data() {
    return {
      user: {
        nombre: "",
        tipoUsuario: "",
        codigoQR: "",
        activo: true,
        representante: "",
        password: "",
        email: "",
        telefono: "",
        direccion: "",
        hijos: [],
      },
      headers: [
        { text: "Nombre", value: "nombre", width: "30%" },
        { text: "Correo", value: "email", width: "40%" },
        { text: "Código QR", value: "codigoQR", width: "20%" },
        { text: "Acciones", value: "acciones", sortable: false, width: "10%" },
      ],
      dialogHijo: false,
      hijoForm: {
        nombre: "",
        email: "",
        codigoQR: "",
      },
      editandoHijo: null,
    };
  },
  methods: {
    abrirModalAgregarHijo() {
      this.hijoForm = { nombre: "", email: "", codigoQR: "" };
      this.editandoHijo = null;
      this.dialogHijo = true;
    },
    abrirModalEditarHijo(index) {
      this.hijoForm = { ...this.user.hijos[index] };
      this.editandoHijo = index;
      this.dialogHijo = true;
    },
    cerrarModalHijo() {
      this.dialogHijo = false;
    },
    guardarHijo() {
      if (this.editandoHijo !== null) {
        this.$set(this.user.hijos, this.editandoHijo, { ...this.hijoForm });
      } else {
        this.user.hijos.push({ ...this.hijoForm });
      }
      this.dialogHijo = false;
    },
    removerHijo(index) {
      this.user.hijos.splice(index, 1);
    },
    registerUser() {
      console.log("Usuario registrado:", this.user);
      api.post('/users', this.user)
        .then(response => {
          console.log(response.data);
          this.$router.push({ name: 'Login' });
        })
        .catch(error => {
          console.error(error);
        });
    },
  },
};
</script>
