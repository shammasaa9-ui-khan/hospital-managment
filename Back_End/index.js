
require('dotenv').config();
const express = require('express');

const ToConnrctDB = require('./DataBase/DB.js');
const hospilal = require('./routes/doctor_router.js');
const department = require('./routes/department_rout.js');
const dashboardRoutes = require('./routes/dashboard.js');
const authRoutes = require('./routes/auth_routes');
const appointment =require('./routes/appointments.js')


const cors = require('cors');

const app = express();

ToConnrctDB();

app.use(cors({
  origin: function(origin, callback) {
    callback(null, true);
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(express.json());
app.use('/api/hos', hospilal);
app.use('/api/department', department);
app.use('/api/paragraph', require('./routes/para_route.js'));
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/appointment',appointment);

const { notFound, errorHandler } = require('./middleware/error-middleware');
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
