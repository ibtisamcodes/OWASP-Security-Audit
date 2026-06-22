const express = require('express');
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

// Safe health check - No secrets leaked (OWASP A02 Fix)
app.get('/api/health', (req, res) => {
    res.json({
        status: 'running',
        environment: process.env.NODE_ENV || 'development',
        serverTime: new Date().toISOString()
    });
});

// REMOVED: app.get('/api/config') is completely deleted to prevent unauthorized exposure (OWASP A01 Fix).

// Secure Error Handler - No stack traces or configs leaked (OWASP A05 Fix)
app.use((err, req, res, next) => {
    // Log internally for the engineering team, never expose to the client
    console.error(err.stack); 
    
    res.status(500).json({
        error: 'Internal Server Error'
    });
});

app.listen(config.PORT, () => {
    console.log('=================================');
    console.log('Server running on port:', config.PORT);
    console.log('=================================');
});

module.exports = app;