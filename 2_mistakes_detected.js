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
        // 🚨 Mistake: Leaks sensitive keys (OWASP A02)[cite: 114, 115].
        // 🛠️ Fix: Delete all secret fields here.
        environment: 'production',
        serverTime: new Date().toISOString()
    });
});

// 🚨 Mistake: Missing auth check (OWASP A01)[cite: 111, 112].
// 🛠️ Fix: Delete this entire route completely.
app.get('/api/config', (req, res) => {
    res.json(config);
});

app.use((err, req, res, next) => {
    // 🚨 Mistake: Verbose errors exposed (OWASP A05)[cite: 123, 124].
    // 🛠️ Fix: Send generic message to user.
    res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(config.PORT, () => {
    console.log('=================================');
    console.log('Server running on port:', config.PORT);
    // 🚨 Mistake: Plaintext logged keys (OWASP A02)[cite: 114, 115].
    // 🛠️ Fix: Delete these console log lines.
    console.log('=================================');
});

module.exports = app;