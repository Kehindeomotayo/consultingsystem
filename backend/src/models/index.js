const User = require('./user');
const Consultation = require('./consultation');
const Message = require('./message');
const PatientProfile = require('./patientProfile');
const DoctorProfile = require('./doctorProfile');
const LabProfile = require('./labProfile');
const PharmacyProfile = require('./pharmacyProfile');
const AdminProfile = require('./adminProfile');
const SupportTicket = require('./supportTicket');

PatientProfile.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(PatientProfile, { foreignKey: 'userId', as: 'patientProfile' });

DoctorProfile.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(DoctorProfile, { foreignKey: 'userId', as: 'doctorProfile' });

LabProfile.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(LabProfile, { foreignKey: 'userId', as: 'labProfile' });

PharmacyProfile.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(PharmacyProfile, { foreignKey: 'userId', as: 'pharmacyProfile' });

AdminProfile.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(AdminProfile, { foreignKey: 'userId', as: 'adminProfile' });

User.hasMany(Consultation, { foreignKey: 'patient_id', as: 'PatientConsultations' });
User.hasMany(Consultation, { foreignKey: 'doctorId', as: 'DoctorConsultations' });

Consultation.belongsTo(User, { foreignKey: 'patientId', as: 'patient' });
Consultation.belongsTo(User, { foreignKey: 'doctorId', as: 'doctor' });

Consultation.hasMany(Message, { foreignKey: 'consultationId', as: 'messages' });
Message.belongsTo(Consultation, { foreignKey: 'consultationId' });

User.hasMany(Message, { foreignKey: 'senderId' });
Message.belongsTo(User, { foreignKey: 'senderId', as: 'Sender' });

SupportTicket.belongsTo(User, { foreignKey: 'userId', as: 'user' });
SupportTicket.belongsTo(User, { foreignKey: 'agentId', as: 'agent' });

module.exports = { User, Consultation, Message };