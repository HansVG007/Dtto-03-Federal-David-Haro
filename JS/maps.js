//Variable principal, es el mapa prinicipal el lienzo, función Lmap después coordenadas del 
//mapa y luego el zoom, abajo ya ponemos las capas que queremos visualizar en este lienzo que
//esta en el DIV

var mapa_principal = L.map('Mapa_Principal').setView([21.185474379316585, -101.68966391353895],14);


//DESPUES DE CREAR LA VISUALIZACION PRINICIPAL QUE ESTÁ ARRIBA
//PASAMOS A ENLAZAR LAS TILE LAYERS, LAS BASES CARTOGRÁFICAS

var osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png");

var gmaps = L.tileLayer('https://mt1.google.com/vt/lyrs=r&x={x}&y={y}&z={z}').addTo(mapa_principal);

var gsat = L.tileLayer('http://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}');


//-----------------CAPAS  DE INTERES--------------------------------------------------------------
// AGREGAMOS LAS CAPAS QUE SE VEAN DE PUNTOS O POLIGONOS, LINEAS CON VARIABLES DESPUÉS
// DE CREAR EL GEOJASON BAUTIZARLO EN JS Y ENLAZARLO EN EL HTML, AHORA SE CREA LA VARIABLE AQUÍ DE
// VISUALIZACIÓN



var localidades_rurales18 = L.geoJSON(localidades_rurales,{
                            pointToLayer:function(feature,latlng){
                            return L.marker(latlng,{
                            icon:logo_loc_rural  
                            });
                            },
                            onEachFeature: popupLocRural18})  //Aspecto de visuliazación, pero depués se agrega la simbología, en el segundo argumento que son las llaves

console.log(localidades_rurales18)

//--CLUSTER DE PUNTOS-------------------------------------------------

var cluster_locrural18 = L.markerClusterGroup();
cluster_locrural18.addLayer(localidades_rurales18)



//-------------------------------------------------------------------
//----Modificación Simbolgías
var manzanas_urbanas18    = L.geoJSON(manzanas_urbanas, {
    style: cargarstylospob21,
    onEachFeature: popupManzanas
});

console.log(manzanas_urbanas18)


var colonia_urbana_general = L.geoJSON(colonia_urbana, {
    style: colonias_urbanasjs,
    onEachFeature: popupColonias
});


var secciones_prioridaddtto3 = L.geoJSON(secciones_prioridad,{
    style: stylo_secciones_prioridad,
    onEachFeature: popupSecciones
});
console.log(secciones_prioridaddtto3)




//Creamos un controlador de capas, que es lo que se pone a continuación
//Este es el diccionario, a un texto le asiganos la variable a la que se refiere
var bases_cartograficas_controlador = { "Desactivar Capas" : L.layerGroup([]),
    "Open Street Maps" : osm,
    "Google Maps"    : gmaps,
    "Google Satélite": gsat,
}

//Diccionario de las Capas de Interés que agregamos que vamos a controlar

var capas_de_interes ={
    "Secciones Prioridad"              :  secciones_prioridaddtto3,
    "Colonias Urbanas"                 : colonia_urbana_general,
    "Manzanas Urbanas +18"             : manzanas_urbanas18,
    "Localidades Rurales +18"          : localidades_rurales18,
    "Localidades Rurales +18 Cluster"  : cluster_locrural18,
}

//Agregamos la funcion del controlador, le agregamos la variable que tiene el diccionario la 
//de bases cartográficas y le gregamos el .addTo(mapa_principal)

L.control.layers(bases_cartograficas_controlador,capas_de_interes).addTo(mapa_principal);




