'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Camera } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import Input from '@/components/Common/Input';
import Select from '@/components/Common/Select';

export default function DoctorProfileEdit() {
  const userData = useAuthStore((state) => state.user);

  const user = userData?.profile || null;

  const [formData, setFormData] = useState({
    userId: '',
    uuid: '',
    role: '',
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    gender: '',
    dateOfBirth: '',
    licenceNumber: '',
    specialization: '',
    yearsOfExperience: '',
    education: '',
    hospitalAffiliation: '',
    address: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState('/images/patient2.jpg');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        userId: user.userId || '',
        uuid: user.id || '',
        role: user.role || '',
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        phone: user.phone || '',
        email: user.email || '',
        gender: user.gender || '',
        dateOfBirth: user.dateOfBirth?.slice(0, 10) || '',
        licenceNumber: user.licenceNumber || '',
        specialization: user.specialization || '',
        yearsOfExperience: user.yearsOfExperience || '',
        education: user.education || '',
        hospitalAffiliation: user.hospitalAffiliation || '',
        address: user.address || '',
      });
      if (user.avatar) setProfileImage(user.avatar);
    }
  }, [user]);

  const validateForm = () => {
    const errors = {};
    const requiredFields = [
      'firstName', 'lastName', 'phone', 'email',
      'gender', 'dateOfBirth', 'licenceNumber', 'address'
    ];

    requiredFields.forEach(field => {
      if (!formData[field]?.trim()) {
        errors[field] = 'This field is required';
      }
    });

    // Validate gender
    if (formData.gender && !['male', 'female'].includes(formData.gender.toLowerCase())) {
      errors.gender = 'Gender must be either male or female';
    }

    // Validate email format
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setProfileImage(imageURL);
      // TODO: Upload to server & update user profile picture URL
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const res = await fetch('/api/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSuccessMsg('Doctor profile updated successfully.');
        setIsEditing(false);
      } else {
        const data = await res.json();
        throw new Error(data.message || 'Update failed.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
      setTimeout(() => {
        setSuccessMsg('');
        setErrorMsg('');
      }, 4000);
    }
  };

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Doctor Profile</h2>
        <button
          onClick={() => setIsEditing((prev) => !prev)}
          className="bg-blue-600 text-white px-4 py-1 rounded-md hover:bg-blue-700"
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      {/* Avatar */}
      <div className="flex justify-center mb-6">
        <div className="relative w-32 h-32">
          <Image
            src={profileImage}
            alt="Doctor Avatar"
            fill
            className="rounded-full object-cover border-4 border-white shadow"
          />
          {isEditing && (
            <label className="absolute bottom-0 right-0 bg-white p-1 rounded-full shadow cursor-pointer">
              <Camera className="w-5 h-5 text-gray-700" />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-xl shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Input
            name="firstName"
            label="First Name"
            value={formData.firstName}
            onChange={handleChange}
            disabled={!isEditing}
            required
            error={formErrors.firstName}
          />

          <Input
            name="lastName"
            label="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            disabled={!isEditing}
            required
            error={formErrors.lastName}
          />

          <Input
            name="phone"
            label="Phone"
            value={formData.phone}
            onChange={handleChange}
            disabled={!isEditing}
            required
            error={formErrors.phone}
          />

          <Input
            name="email"
            label="Email"
            value={formData.email}
            onChange={handleChange}
            disabled={!isEditing}
            type="email"
            required
            error={formErrors.email}
          />

          <Select
            name="gender"
            label="Gender"
            value={formData.gender}
            onChange={handleChange}
            disabled={!isEditing}
            options={['', 'male', 'female']}
            required
            error={formErrors.gender}
          />

          <Input
            name="dateOfBirth"
            label="Date of Birth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            disabled={!isEditing}
            type="date"
            required
            error={formErrors.dateOfBirth}
          />

          <Input
            name="licenceNumber"
            label="License Number"
            value={formData.licenceNumber}
            onChange={handleChange}
            disabled={!isEditing}
            required
            error={formErrors.licenceNumber}
          />

          <Input
            name="address"
            label="Location"
            value={formData.address}
            onChange={handleChange}
            disabled={!isEditing}
            required
            error={formErrors.address}
          />
        </div>

        {/* Specialization */}
        <div>
          <h4 className="text-lg font-semibold mb-1">Specialization</h4>
          <textarea
            name="specialization"
            value={formData.specialization}
            onChange={handleChange}
            disabled={!isEditing}
            placeholder="e.g. Cardiology, Neurology, Pediatrics"
            className="w-full p-2 border rounded-md h-24"
          />
        </div>

        {/* Years of Experience */}
        <div>
          <h4 className="text-lg font-semibold mb-1">Years of Experience</h4>
          <input
            type="number"
            name="yearsOfExperience"
            value={formData.yearsOfExperience}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full p-2 border rounded-md"
            min="0"
            max="50"
          />
        </div>

        {/* Education */}
        <div>
          <h4 className="text-lg font-semibold mb-1">Education</h4>
          <textarea
            name="education"
            value={formData.education}
            onChange={handleChange}
            disabled={!isEditing}
            placeholder="List your educational background and degrees"
            className="w-full p-2 border rounded-md h-24"
          />
        </div>

        {/* Hospital Affiliation */}
        <div>
          <h4 className="text-lg font-semibold mb-1">Hospital Affiliation</h4>
          <textarea
            name="hospitalAffiliation"
            value={formData.hospitalAffiliation}
            onChange={handleChange}
            disabled={!isEditing}
            placeholder="List hospitals or clinics you're affiliated with"
            className="w-full p-2 border rounded-md h-24"
          />
        </div>

<<<<<<< HEAD
        
=======
        {/* Experience */}
        <div>
          <h4 className="text-lg font-semibold mb-1">Professional Experience</h4>
          <textarea
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            disabled={!isEditing}
            placeholder="Describe your professional experience"
            className="w-full p-2 border rounded-md h-24"
          />
        </div>
>>>>>>> main

        {/* Status Messages */}
        {successMsg && <p className="text-green-600">{successMsg}</p>}
        {errorMsg && <p className="text-red-600">{errorMsg}</p>}

        {/* Submit */}
        {isEditing && (
          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        )}
      </form>
    </div>
  );
}