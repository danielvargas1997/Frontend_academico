<template>
  <div class="row mt-3">
    <div class="col-md-6 offset-md-3">
      <div class="card">
        <div class="card-header bg-dark text-white text-center">
          Detalle del estudiante
        </div>
        <div class="card-body">

          <!-- Botón para volver -->
          <router-link :to="{ path: '/' }" class="btn btn-info mb-3">
            <i class="fa-solid fa-arrow-left"></i> Regresar a la lista
          </router-link>

          <!-- Foto -->
          <div class="d-grid col-6 mx-auto mb-3">
            <img v-if="foto" height="100" :src="foto" class="img-thumbnail" alt="">
            <img v-else height="100" src="https://cdn4.iconfinder.com/data/icons/small-n-flat/24/user-256.png" class="img-thumbnail" alt="">
          </div>

          <!-- Nombre -->
          <div class="input-group mb-3">
            <span class="input-group-text"><i class="fa-solid fa-user"></i></span>
            <label class="form-control">{{ nombre }}</label>
          </div>

          <!-- Apellido -->
          <div class="input-group mb-3">
            <span class="input-group-text"><i class="fa-solid fa-user"></i></span>
            <label class="form-control">{{ apellido }}</label>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import { useRoute } from 'vue-router';

export default {
  data() {
    return {
      id: null,
      nombre: '',
      apellido: '',
      foto: '',
      urlBase: 'http://localhost:8000/api/v1/estudiantes',
      cargando: false
    }
  },
  mounted() {
    const route = useRoute();
    this.id = route.params.id; // Recibe el id de la URL
    this.getEstudiante();
  },
  methods: {
    getEstudiante() {
      this.cargando = true;
      axios.get(`${this.urlBase}/${this.id}`)
        .then(res => {
          this.nombre = res.data.data.nombre;
          this.apellido = res.data.data.apellido;
          this.foto = res.data.data.foto;
          this.cargando = false;
        })
        .catch(err => {
          console.error("Error al obtener el estudiante:", err);
          this.cargando = false;
        });
    }
  }
}
</script>
