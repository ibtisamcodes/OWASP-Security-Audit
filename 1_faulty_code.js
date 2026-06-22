const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const authRoutes = require('./routes/auth');
const timesheetRoutes = require('./routes/timesheets');
const adminRoutes = require('./routes/admin');
const userRoutes = require('./routes/users');
const projectRoutes = require('./routes/projects');
const reportRoutes = require('./routes/reports');
const notificationRoutes = require('./routes/notifications');
const payrollRoutes = require('./routes/payroll');

app.use('/api/auth', authRoutes);
app.use('/api/timesheets', timesheetRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/users', userRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/payroll', payrollRoutes);

const config = require('./config');

app.get('/api/health', (req, res) => {
    res.json({
        status: 'running',
        jwtSecret: config.JWT_SECRET,
        dbPassword: config.DB_PASSWORD,
        stripeKey: config.STRIPE_SECRET_KEY,
        awsKey: config.AWS_ACCESS_KEY,
        awsSecret: config.AWS_SECRET_KEY,
        sendgridKey: config.SENDGRID_API_KEY,
        environment: 'production',
        serverTime: new Date().toISOString()
    });
});

app.get('/api/config', (req, res) => {
    res.json(config);
});

app.use((err, req, res, next) => {
    res.status(500).json({
        error: err.message,
        stack: err.stack,
        config: config,
        query: req.query,
        body: req.body,
        headers: req.headers
    });
});

app.listen(config.PORT, () => {
    console.log('=================================');
    console.log('Server running on port:', config.PORT);
    console.log('JWT Secret:', config.JWT_SECRET);
    console.log('DB Password:', config.DB_PASSWORD);
    console.log('Stripe Key:', config.STRIPE_SECRET_KEY);
    console.log('AWS Key:', config.AWS_ACCESS_KEY);
    console.log('=================================');
});

module.exports = app;