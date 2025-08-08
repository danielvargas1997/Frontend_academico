<template>
  <div class="row">
    <div class="col-lg-8 offset-lg-2">
      <div class="table-responsive">
        <table class="table table-bordered table-hover">
          <thead>
            <tr>
              <th>#</th>
              <th>ID</th>
              <th>FOTO</th>
              <th>NOMBRE</th>
              <th>APELLIDO</th>
              <th>REGISTRADO</th>
              <th></th>
            </tr>
          </thead>
          <tbody class="table-group-divider" id="contenido">
            <tr v-if="cargando">
              <td colspan="7" class="text-center">
                <h3>Cargando...</h3>
              </td>
            </tr>
            <tr v-else v-for="(est, i) in estudiantes" :key="est.id || i">
              <td>{{ i + 1 }}</td>
              <td>{{ est.id || '—' }}</td>
              <td>
                <img
                  v-if="est.foto"
                  style="width: 150px"
                  :src="est.foto"
                  class="img-thumbnail"
                  alt=""
                >
                <img
                  v-else
                  style="width: 150px"
                  src="https://cdn4.iconfinder.com/data/icons/small-n-flat/24/user-256.png"
                  class="img-thumbnail"
                  alt=""
                >
              </td>
              <td>{{ est.nombre }}</td>
              <td>{{ est.apellido }}</td>
              <td>{{ formatFecha(est.created_at) }}</td>
              <td>
                <router-link :to="{ path: 'viewE/' + est.id }" class="btn btn-info">
                  <i class="fa-solid fa-eye"></i>
                </router-link>
                &nbsp;
                <router-link :to="{ path: 'editE/' + est.id }" class="btn btn-warning">
                  <i class="fa-solid fa-edit"></i>
                </router-link>
                &nbsp;
                <button
                  class="btn btn-danger"
                  @click="eliminar(est.id, est.nombre)"
                >
                  <i class="fa-solid fa-trash"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { confirmar } from "../funciones";

export default {
  data() {
    return {
      estudiantes: [],
      cargando: false
    };
  },
  mounted() {
    this.getEstudiantes();
  },
  methods: {
    getEstudiantes() {
      this.cargando = true;
      axios
        .get("http://localhost:8000/api/v1/estudiantes")
        .then((res) => {
          // Ajusta según tu backend: si los datos vienen en res.data.data
          this.estudiantes = res.data.data || res.data;
        })
        .catch(() => {
          this.estudiantes = [];
        })
        .finally(() => {
          this.cargando = false;
        });
    },
    eliminar(id, nombre) {
      confirmar(
        "http://localhost:8000/api/v1/estudiantes/",
        id,
        "Eliminar registro",
        `¿Realmente desea eliminar a ${nombre}?`
      );
    },
    formatFecha(fecha) {
      if (!fecha) return "—";
      return new Date(fecha).toLocaleDateString("es-CO");
    }
  }
};
</script>
