const User = require('./user');
const Consultation = require('./consultation');
const Message = require('./message');
const PatientProfile = require('./patientProfile');
const DoctorProfile = require('./doctorProfile');

PatientProfile.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(PatientProfile, { foreignKey: 'userId' });

DoctorProfile.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(DoctorProfile, { foreignKey: 'userId' });

User.hasMany(Consultation, { foreignKey: 'patientId', as: 'PatientConsultations' });
User.hasMany(Consultation, { foreignKey: 'doctorId', as: 'DoctorConsultations' });

Consultation.belongsTo(User, { foreignKey: 'patientId', as: 'Patient' });
Consultation.belongsTo(User, { foreignKey: 'doctorId', as: 'Doctor' });

Consultation.hasMany(Message, { foreignKey: 'consultationId' });
Message.belongsTo(Consultation, { foreignKey: 'consultationId' });

User.hasMany(Message, { foreignKey: 'senderId' });
Message.belongsTo(User, { foreignKey: 'senderId', as: 'Sender' });

module.exports = { User, Consultation, Message };