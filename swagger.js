const swaggerAutogen = require('swagger-autogen');

const outputFile= './swagger.json';
const endpointFiles= ['./index.js'];
const doc = {
    info:{
        title: 'Api de Conferencias',
        info: 'Api que estra centrada en conferencias y enventos'
    },
    schema: {
        host: 'localhost:3690',
        schemes: ['http']
    }
}

swaggerAutogen()(outputFile, endpointFiles, doc);
