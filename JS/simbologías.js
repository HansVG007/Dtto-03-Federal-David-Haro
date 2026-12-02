var secciones_nuevasjs = {
    color: "gray",
    weight: 1.5,
    dashArray: '0',
    fillOpacity: 0.2,
    fillColor: "gray",
};

var colonias_urbanasjs = {
   color: "blue",
    weight: 1.5,
    dashArray: '5.5',
    fillOpacity: 0.2,
    fillColor: "blue", 
};

function obtenerPob21(POB21){
    return POB21 <=  41 ? '#FD6B5D':
           POB21 <= 102 ? '#FC1703':
           POB21 <= 251 ? '#CF1302':
           POB21 <= 755 ? '#740B01':
                          '#C5C4C4';
        };

function cargarstylospob21(feature){
    return{
         fillColor: obtenerPob21(feature.properties.POB21),
         fillOpacity: 0.4,
         weight: .5,
         color: "red",
         opacity: .4,
         dashArray: '0',
        }
}

function stylo_secciones_prioridad(feature){
    switch(feature.properties.PRIORIDAD){
        case "ALTA":
            return {
                color: "#000000",
                weight: 1,
                fillColor:"#CF1302",
                fillOpacity: .3,
                dashArray: '1',
            };
        
        case "MEDIA":
            return{
                color: "#000000",
                weight: 1,
                fillColor:" #F8D925",
                fillOpacity: .3,
                dashArray: '1',
            };
        case "BAJA":
            return{
                color: "#000000",
                weight: 1,
                fillColor:"#05CC16",
                fillOpacity: .3,
                dashArray: '1',
            }
    }
}



