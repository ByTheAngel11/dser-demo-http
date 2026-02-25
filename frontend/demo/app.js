const hostname = "localhost";
/**
 * Agregamos el evento click al botón fetchData del documento HTML
 */
document.getElementById('fetchData').addEventListener('click', ()=> {
    const lastModified = localStorage.getItem('lastModified');

    fetch(`http://${hostname}:3000/producto`, {
        method: 'GET',
        headers: lastModified ? { 'If-Modified-Since': lastModified } : {}
    })
    .then(response => {
        if (response.status === 304) {
            // Los datos no han cambiado
            const dataContainer = document.getElementById('dataContainer');
            dataContainer.innerHTML = `<p>El producto no ha sido modificado.</p>`;
            console.log('Data is cached, not modified.');
            return Promise.resolve(null);
        } else {
            // Los datos han cambiado o es la primera vez
            return response.json().then(data => {
                // Guardar la nueva fecha de última modificación
                const newLastModified = response.headers.get('Last-Modified');
                if (newLastModified) {
                    localStorage.setItem('lastModified', newLastModified);
                    console.log(newLastModified);
                }
                return data;
            });
        }
    })
    .then(data => {
        if (data) {
            // Mostrar los datos actualizados
            const dataContainer = document.getElementById('dataContainer');
            dataContainer.innerHTML = `
                <p>Producto: ${data.nombre}</p>
                <p>Precio: $${data.precio}</p>
            `;
        }
    })
    .catch(error => {
        console.error('Error fetching data:', error);
    });
});