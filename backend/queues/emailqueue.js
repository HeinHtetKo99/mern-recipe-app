const Queue = require('bull');
const sendEmail = require('../helpers/sendEmail');
const EmailQueue = new Queue('email-queue', 'redis://127.0.0.1:6379');

EmailQueue.process(async (job) => {
        await sendEmail(job.data);
});

module.exports = EmailQueue;