<template>
    <v-container>
      <v-form @submit.prevent="loginUser">
        <v-text-field v-model="email" label="Correo" required />
        <v-text-field v-model="password" label="Contraseña" type="password" required />
        <v-btn type="submit" color="primary">Iniciar sesión</v-btn>
        <v-btn @click="goToRegister" color="secondary">Registrar nuevo usuario</v-btn>
      </v-form>
    </v-container>
  </template>
  
  <script>
  export default {
    data() {
      return {
        email: '',
        password: '',
      };
    },
    methods: {
      loginUser() {
        console.log('Intentando iniciar sesión con:', this.email);
        // Aquí iría la lógica para autenticar al usuario
      },
      goToRegister() {
        this.$router.push({ name: 'Register' });
      }
    }
  };
  </script>
  