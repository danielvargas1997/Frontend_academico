<template>
  <div class="row mt-3">
    <div class="col-md-6 offset-md-3">
      <div class="card">
        <div class="card-header bg-dark text-white text-center">
          Registrar estudiante
        </div>
        <div class="card-body">
          <form @submit="guardar">
            <div class="d-grid col-6 mx-auto mb-3">
              <img
                id="fotoimg"
                height="100"
                :src="foto || 'https://cdn4.iconfinder.com/data/icons/small-n-flat/24/user-256.png'"
                class="img-thumbnail"
                alt="Foto estudiante"
              >
            </div>
            <div class="input-group mb-3">
              <span class="input-group-text"><i class="fa-solid fa-user"></i></span>
              <input type="text" v-model="nombre" id="nombre" placeholder="Ingrese su nombre" required maxlength="50" class="form-control">
            </div>
            <div class="input-group mb-3">
              <span class="input-group-text"><i class="fa-solid fa-user"></i></span>
              <input type="text" v-model="apellido" id="apellido" placeholder="Ingrese su apellido" required maxlength="50" class="form-control">
            </div>
            <div class="input-group mb-3">
              <span class="input-group-text"><i class="fa-solid fa-gift"></i></span>
              <input @change="previsualizarFoto" type="file" accept="image/png, image/jpeg, image/gif" class="form-control">
            </div>
            <div class="d-grid col-6 mx-auto mb-3">
              <button class="btn btn-success">
                <i class="fa-solid fa-floppy-disk"></i> Registrar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mostrarAlerta, enviarSolicitud } from '../funciones';

export default {
  data() {
    return {
      nombre: '',
      apellido: '',
      foto: '',
      url: 'http://localhost:8000/api/v1/estudiantes',
      cargando: false
    };
  },
  methods: {
    guardar(event) {
      event.preventDefault();
      const miFoto = document.getElementById('fotoimg');
      this.foto = miFoto ? miFoto.src : '';

      if (this.nombre.trim() === '') {
        mostrarAlerta('Ingrese un nombre', 'warning', 'nombre');
      } else if (this.apellido.trim() === '') {
        mostrarAlerta('Ingrese un apellido', 'warning', 'apellido');
      } else {
        const parametros = {
          nombre: this.nombre.trim(),
          apellido: this.apellido.trim(),
          foto: this.foto.trim(),
        };
        enviarSolicitud('POST', parametros, this.url, 'Estudiante registrado!');
      }
    },
    previsualizarFoto(event) {
      const reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]);
      reader.onload = () => {
        const miFoto = document.getElementById('fotoimg');
        if (miFoto) {
          miFoto.src = reader.result;
          this.foto = reader.result;
        }
      };
    }
  }
};
</script>
