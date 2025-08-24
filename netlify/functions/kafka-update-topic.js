const { kafka } = require('./_kafka');
const { ConfigResourceTypes } = require('kafkajs');
exports.handler = async (event) => {
  const { topic, configEntries = [] } = JSON.parse(event.body || '{}');
  if (!topic || !Array.isArray(configEntries)) {
    return { statusCode: 400, body: 'topic and configEntries[] required' };
  }
  const admin = kafka.admin();
  await admin.connect();
  try {
    await admin.alterConfigs({
      validateOnly: false,
      resources: [{
        type: ConfigResourceTypes.TOPIC,
        name: topic,
        configEntries
      }]
    });
    return { statusCode: 200, body: JSON.stringify({ updated: true }) };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ error: e.message }) };
  } finally {
    await admin.disconnect();
  }
};
