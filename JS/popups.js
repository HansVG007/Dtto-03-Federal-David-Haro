//SIMBOLOGIA POPUPS DE LAS SECCIONES, COLONIAS Y MANZANAS

//POPUP MANZANAS
function popupManzanas(feature, layer) {
    if (feature.properties) {
        var contenido = `
            <div>
                <h4>Datos de la Manzana</h4>
                <p><b>Población+18:</b> ${feature.properties.POB21 || 'Sin dato'}</p>
            </div>
        `;
        layer.bindPopup(contenido);
    }
}

function popupColonias(feature, layer) {
    if (feature.properties) {
        var contenido = `
            <div>
                <h4 style="color: blue;">Colonia: ${feature.properties.NOMBRE || 'Sin nombre'}</h4>
                <p><b>Código Postal:</b> ${feature.properties.CP || 'Sin dato'}</p>
                <p><b>Municipio:</b> ${feature.properties.MUNICIPIO || 'Sin dato'}</p>
            </div>
        `;
        layer.bindPopup(contenido);
    }
}

function popupSecciones(feature, layer) {
    if (feature.properties) {
        var contenido = `
            <div>
                <h4 style="color: brown;">Sección: ${feature.properties.seccion || 'Sin dato'}</h4>
                <p><b>Distrito Federal:</b> ${feature.properties.distrito_f || 'Sin dato'}</p>
                <p><b>Prioridad:</b> ${feature.properties.PRIORIDAD || 'Sin dato'}</p>
                <p><b>Ganador:</b> ${feature.properties.GANADOR || 'Sin dato'}</p>
                <p><b>Área Hectáreas:</b> ${feature.properties["AREA HA"] || 'Sin dato'}</p>
                <p><b>Densidad Electoral:</b> ${feature.properties["DENSIDAD ELEC"] || 'Sin dato'}</p>
                <p><b>Lista Nominal 2026:</b> ${feature.properties["LN 2026"] || 'Sin dato'}</p>
                <p><b>Votos Morena:</b> ${feature.properties.MORENA || 'Sin dato'}</p>
            </div>
        `;
        layer.bindPopup(contenido);
    }
}

// FUNCION DE POP UP DE LOCALIDADES RURALES

function popupLocRural18(feature, layer){
          var contenido = `
            <div>
                <h4 style="color: red;">Nombre: ${feature.properties.NOMGEO || 'Sin dato'}</h4>
                <p><b>Población +18:</b> ${feature.properties.POB21 || 'Sin dato'}</p>
            </div>
        `;
        layer.bindPopup(contenido);
}