const { kafka } = require('./_kafka');
exports.handler = async (event) => {
  const { topic } = JSON.parse(event.body || '{}');
  if (!topic) return { statusCode: 400, body: 'topic required' };
  const admin = kafka.admin();
  await admin.connect();
  try {
    await admin.deleteTopics({ topics: [topic] });
    return { statusCode: 200, body: JSON.stringify({ deleted: true }) };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ error: e.message }) };
  } finally {
    await admin.disconnect();
  }
};
