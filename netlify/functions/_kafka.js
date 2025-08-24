const { Kafka, logLevel } = require('kafkajs');
const brokers = (process.env.KAFKA_BROKERS || '').split(',').map(s => s.trim()).filter(Boolean);
const kafka = new Kafka({
  clientId: process.env.KAFKA_CLIENT_ID || 'netlify-kafka-admin',
  brokers,
  ssl: process.env.KAFKA_SSL === 'true',
  sasl: process.env.KAFKA_USERNAME ? {
    mechanism: process.env.KAFKA_SASL_MECHANISM || 'scram-sha-256',
    username: process.env.KAFKA_USERNAME,
    password: process.env.KAFKA_PASSWORD,
  } : undefined,
  logLevel: logLevel.NOTHING
});
module.exports = { kafka };
