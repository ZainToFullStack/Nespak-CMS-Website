// ✅ .env SAB SE PEHLE load hona chahiye (email service isko padhti hai)
require('./config/env');

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');

const { env } = require('./config/env');
const { connectDB } = require('./config/db');
const healthRoute = require('./routes/health');
const contactRoute = require('./routes/contact.routes');
const applicationRoute = require('./routes/application.routes');
const adminAuthRoute = require('./routes/adminAuth.routes'); 
const adminJobRoute = require('./routes/adminJob.routes');
const adminDashboardRoute = require('./routes/adminDashboard.routes');
const contentRoute = require('./routes/content.routes');
const { startExpiredJobCleanup } = require('./cron/removeExpiredJobs');

const app = express();

// Middlewares
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      frameSrc: ["'self'", 'https://www.google.com'],
    },
  },
}));
app.use(cors({
  origin: env.CORS_ORIGIN, //  http://localhost:3000 allowed
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Serve uploaded CVs statically (for admin panel later)
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Routes
app.use('/health', healthRoute);
app.use('/api/contact', contactRoute);  // Messages received from user
app.use('/api/applications', applicationRoute); // Applications received from user
app.use('/api/admin', adminAuthRoute); // Admin Auth Route (Login)
app.use('/api/admin/dashboard', adminDashboardRoute); // Admin Dashboard
app.use('/api/jobs', adminJobRoute);  // Create or edit jobs
app.use('/api/content', contentRoute);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: `Route ${req.originalUrl} not found`,
  });
});

// Start Server
const startServer = async () => {
  await connectDB();
  startExpiredJobCleanup();

  app.listen(env.PORT, () => {
    console.log(`🚀 Server running at http://localhost:${env.PORT}`);
    console.log(`🌍 Environment: ${env.NODE_ENV}`);
    console.log(`🔗 CORS allowed for: ${env.CORS_ORIGIN}`);
  });
};

startServer();
