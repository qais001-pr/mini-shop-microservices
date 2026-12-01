const pino = require('pino');

const lokiHost = process.env.LOKI_HOST;

const logger = pino({
    level: process.env.LOG_LEVEL || 'info',

    timestamp: pino.stdTimeFunctions.isoTime,

    formatters: {
        level(label) {
            return { level: label };
        }
    },

    ...(lokiHost && {
        transport: {
            target: 'pino-loki',

            options: {
                host: lokiHost,

                labels: {
                    application: 'user-service',
                    environment: process.env.NODE_ENV || 'development'
                },

                batching: {
                    interval: 5,
                    maxBufferSize: 100
                }
            }
        }
    })
});

module.exports = logger;