const { kafka } = require('./_kafka');
exports.handler = async (event) => {
  const { topic, partitions = 1, replicationFactor = 1, configEntries = [] } = JSON.parse(event.body || '{}');
  if (!topic) return { statusCode: 400, body: 'topic required' };
  const admin = kafka.admin();
  await admin.connect();
  try {
    const ok = await admin.createTopics({
      topics: [{ topic, numPartitions: partitions, replicationFactor, configEntries }],
      waitForLeaders: true
    });
    return { statusCode: 200, body: JSON.stringify({ created: ok }) };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ error: e.message }) };
  } finally {
    await admin.disconnect();
  }
};
