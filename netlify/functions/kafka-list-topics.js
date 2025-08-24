const { kafka } = require('./_kafka');
exports.handler = async () => {
  const admin = kafka.admin();
  await admin.connect();
  try {
    const topics = await admin.listTopics();
    return { statusCode: 200, body: JSON.stringify({ topics }) };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ error: e.message }) };
  } finally {
    await admin.disconnect();
  }
};
