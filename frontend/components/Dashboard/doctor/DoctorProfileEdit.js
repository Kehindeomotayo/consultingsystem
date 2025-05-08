'use client';

import { useState } from 'react';
import { CalendarCheck, FileText, Stethoscope } from 'lucide-react';

export default function DoctorProfileEdit() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: 'Dr. John Muli',
    mobile: '+254-700123456',
    email: 'john.muli@medmail.com',
    location: 'Nairobi, Kenya',
    gender: 'Male',
    dob: '1982-09-10',
    license: 'KEN-MED-84728',
    specializations: ['General Medicine', 'Cardiology'],
    certifications: ['BLS Certified', 'ACLS Certified'],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSpecializationChange = (index, value) => {
    const updated = [...formData.specializations];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, specializations: updated }));
  };

  const handleAddSpecialization = () => {
    setFormData((prev) => ({
      ...prev,
      specializations: [...prev.specializations, ''],
    }));
  };

  const handleRemoveSpecialization = (index) => {
    const updated = [...formData.specializations];
    updated.splice(index, 1);
    setFormData((prev) => ({ ...prev, specializations: updated }));
  };

  const handleCertificationChange = (index, value) => {
    const updated = [...formData.certifications];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, certifications: updated }));
  };

  const handleAddCertification = () => {
    setFormData((prev) => ({
      ...prev,
      certifications: [...prev.certifications, ''],
    }));
  };

  const handleRemoveCertification = (index) => {
    const updated = [...formData.certifications];
    updated.splice(index, 1);
    setFormData((prev) => ({ ...prev, certifications: updated }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Doctor profile submitted:', formData);
    setIsEditing(false);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Doctor Profile</h2>
          <p className="text-gray-500">Manage your professional information, specializations, and certifications.</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Basic Information */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h4 className="text-xl font-semibold text-gray-800 mb-4">Professional Information</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-sm text-gray-700">
            {['fullName', 'mobile', 'email', 'location', 'gender', 'dob', 'license'].map((field) => (
              <div key={field}>
                <label className="font-medium text-gray-600 capitalize block">
                  {field === 'dob' ? 'Date of Birth' :
                   field === 'license' ? 'License Number' :
                   field.replace(/([A-Z])/g, ' $1')}
                </label>
                <input
                  type={field === 'email' ? 'email' : field === 'dob' ? 'date' : 'text'}
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full mt-1 p-2 border rounded-md"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Specializations */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">Specializations</h4>
          <div className="space-y-3">
            {formData.specializations.map((spec, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={spec}
                  onChange={(e) => handleSpecializationChange(index, e.target.value)}
                  disabled={!isEditing}
                  className="w-full p-2 border rounded-md"
                />
                {isEditing && (
                  <button
                    type="button"
                    onClick={() => handleRemoveSpecialization(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            {isEditing && (
              <button
                type="button"
                onClick={handleAddSpecialization}
                className="mt-2 text-blue-600 hover:underline"
              >
                + Add Specialization
              </button>
            )}
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">Certifications</h4>
          <div className="space-y-3">
            {formData.certifications.map((cert, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={cert}
                  onChange={(e) => handleCertificationChange(index, e.target.value)}
                  disabled={!isEditing}
                  className="w-full p-2 border rounded-md"
                />
                {isEditing && (
                  <button
                    type="button"
                    onClick={() => handleRemoveCertification(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            {isEditing && (
              <button
                type="button"
                onClick={handleAddCertification}
                className="mt-2 text-blue-600 hover:underline"
              >
                + Add Certification
              </button>
            )}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">Recent Activities</h4>
          <ul className="text-gray-700 text-sm space-y-1">
            <li><CalendarCheck className="inline mr-2" /> 3 Appointments today</li>
            <li><FileText className="inline mr-2" /> New report uploaded - May 5</li>
            <li><Stethoscope className="inline mr-2" /> Follow-up with Patient #P045</li>
          </ul>
        </div>

        {isEditing && (
          <div className="text-right">
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
            >
              Save Changes
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
