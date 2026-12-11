const cron = require('node-cron');
const Job = require('../models/adminJob.model');

const removeExpiredJobs = async () => {
  const now = Date.now();
  const expiredJobs = (await Job.find({}, '_id deadline')).filter((job) => {
    const deadline = new Date(job.deadline).getTime();
    return Number.isFinite(deadline) && deadline < now;
  });

  if (expiredJobs.length > 0) {
    const result = await Job.deleteMany({ _id: { $in: expiredJobs.map((job) => job._id) } });
    console.log(`Removed ${result.deletedCount} expired job(s).`);
    return result.deletedCount;
  }
  return 0;
};

const startExpiredJobCleanup = () => {
  const cleanup = () => {
    removeExpiredJobs().catch((error) => {
      console.error('Expired job cleanup failed:', error);
    });
  };

  // Clean up on startup, then every day at midnight UTC.
  cleanup();
  return cron.schedule('0 0 * * *', cleanup, { timezone: 'UTC' });
};

module.exports = { removeExpiredJobs, startExpiredJobCleanup };
