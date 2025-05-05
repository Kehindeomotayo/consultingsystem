const { body } = require('express-validator');

const patientProfileValidator = [
    body('dateOfBirth').optional().isISO8601().toDate(),
    body('gender').optional().isIn(['male', 'female', 'other']),
    body('address').optional().isString(),
    body('phone').optional().isMobilePhone(),
    body('bloodType').optional().isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']),
    body('height').optional().isFloat({ min: 0 }),
    body('weight').optional().isFloat({ min: 0 }),
    body('allergies').optional().isString(),
    body('medicalHistory').optional().isString(),
];

const doctorProfileValidator = [
    body('specialization').optional().isString(),
    body('licenceNumber').optional().isString(),
    body('yearsOfExperience').optional().isInt({ min: 0 }),
    body('education').optional().isString(),
    body('hospitalAffiliation').optional().isString(),
];

const labProfileValidator = [
    body('labName').optional().isString(),
    body('accreditation').optional().isString(),
    body('contact').optional().isMobilePhone(),
];

const pharmacyProfileValidator = [
    body('pharmacyName').optional().isString(),
    body('licenseNumber').optional().isString(),
    body('contact').optional().isMobilePhone(),
];

module.exports = {
    patient: patientProfileValidator,
    doctor: doctorProfileValidator,
    lab: labProfileValidator,
    pharmacy: pharmacyProfileValidator,
};
