import Swal from "sweetalert2";
import axios from "axios";

export function mostrarAlerta(titulo, icono, foco = '') {
    if (foco) {
        document.getElementById(foco)?.focus();
    }
    Swal.fire({
        title: titulo,
        icon: icono,
        customClass: { confirmButton: 'btn btn-primary', popup: 'animated zoomIn' },
        buttonsStyling: false
    });
}

export function confirmar(urlConSlash, id, titulo, mensaje) {
    const url = `${urlConSlash}${id}`;
    Swal.fire({
        title: titulo,
        text: mensaje,
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: '<i class="fa-solid fa-check"></i> Sí, eliminar',
        cancelButtonText: '<i class="fa-solid fa-ban"></i> Cancelar',
        customClass: { confirmButton: 'btn btn-success me-3', cancelButton: 'btn btn-danger' },
        buttonsStyling: false
    }).then((res) => {
        if (res.isConfirmed) {
            enviarSolicitud('DELETE', { id: id }, url, 'Eliminado con éxito');
        } else {
            mostrarAlerta('Operación cancelada', 'info');
        }
    });
}

export function enviarSolicitud(metodo, parametros, url, mensaje) {
    axios({ method: metodo, url: url, data: parametros })
        .then(function (res) {
            if (res.status === 200 || res.status === 201) {
                mostrarAlerta(mensaje, 'success');
                setTimeout(() => window.location.href = '/', 1000);
            } else {
                mostrarAlerta(`Respuesta inesperada (${res.status})`, 'error');
            }
        })
        .catch(function (error) {
            const msg = error.response?.data?.message || 'No se pudo recuperar la respuesta';
            mostrarAlerta(msg, 'error');
        });
}
