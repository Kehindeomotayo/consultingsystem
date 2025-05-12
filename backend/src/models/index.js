const User = require('./user');
const Consultation = require('./consultation');
const Message = require('./message');
const PatientProfile = require('./patientProfile');
const DoctorProfile = require('./doctorProfile');

PatientProfile.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(PatientProfile, { foreignKey: 'userId', as: 'patientProfile' });

DoctorProfile.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(DoctorProfile, { foreignKey: 'userId', as: 'doctorProfile' });

User.hasMany(Consultation, { foreignKey: 'patient_id', as: 'PatientConsultations' });
User.hasMany(Consultation, { foreignKey: 'doctorId', as: 'DoctorConsultations' });

Consultation.belongsTo(User, { foreignKey: 'patientId', as: 'patient' });
Consultation.belongsTo(User, { foreignKey: 'doctorId', as: 'doctor' });

Consultation.hasMany(Message, { foreignKey: 'consultationId', as: 'messages' });
Message.belongsTo(Consultation, { foreignKey: 'consultationId' });

User.hasMany(Message, { foreignKey: 'senderId' });
Message.belongsTo(User, { foreignKey: 'senderId', as: 'Sender' });

module.exports = { User, Consultation, Message };