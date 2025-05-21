'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Camera } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import Input from '@/components/Common/Input';
import Select from '@/components/Common/Select';
import AvatarUpload from '@/components/avatarUpload';
import { useUpdateProfile } from '@/hooks/useUpdateProfile';

export default function PatientProfileEdit() {
    const userData = useAuthStore((state) => state.user);

    const user = userData?.profile || null;

    const { mutate: updateProfile, isLoading, isError, error } = useUpdateProfile()

    const [profile, setProfile] = useState(null);

    const [formData, setFormData] = useState({
        userId: '',
        uuid: '',
        role: '',
        firstName: '',
        avatar: '',
        middleName: '',
        lastName: '',
        phone: '',
        email: '',
        gender: '',
        dateOfBirth: '',
        bloodType: '',
        height: '',
        weight: '',
        address: '',
        allergies: '',
        medicalHistory: '',
    });

    const [isEditing, setIsEditing] = useState(false);
    const [profileImage, setProfileImage] = useState('/images/patient2.jpg');

    // Loader and message states
    const [loading, setLoading] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const getAvatarUrl = (avatarPath) => {
        if (!avatarPath) return '/images/patient1.jpg';
        if (avatarPath.startsWith('http')) return avatarPath;
        return `${process.env.NEXT_PUBLIC_BACKEND_URL}${avatarPath}`;
    };

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                setFormData({
                    userId: user.userId || '',
                    uuid: user.id || '',
                    role: user.role || '',
                    firstName: user.firstName || '',
                    middleName: user.middleName || '',
                    lastName: user.lastName || '',
                    avatar: user.avatar || '',
                    phone: user.phone || '',
                    email: user.email || '',
                    gender: user.gender || '',
                    dateOfBirth: user.dateOfBirth?.slice(0, 10) || '',
                    bloodType: user.bloodType || '',
                    height: user.height || '',
                    weight: user.weight || '',
                    address: user.address || '',
                    allergies: user.allergies || '',
                    medicalHistory: user.medicalHistory || '',
                });
            } catch (err) {
                console.error('Failed to fetch profile:', err);
            }
        };

        if (user) fetchProfile();
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleAvatarUpload = (newAvatar) => {
        setFormData(prev => ({ ...prev, avatar: newAvatar }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccessMsg('');
        setErrorMsg('');

        updateProfile(formData, {
            onSuccess: () => {
                setLoading(false);
                setIsEditing(false);
                setSuccessMsg('Profile updated successfully.');
            }
        })
        // try {
        //   const res = await fetch('/api/update', {
        //     method: 'PUT',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(formData),
        //   });

        //   if (res.ok) {
        //     
        //   } else {
        //     const data = await res.json();
        //     throw new Error(data.message || 'Update failed.');
        //   }
        // } catch (err) {
        //   console.error('Update failed:', err);
        //   setErrorMsg(err.message || 'Something went wrong.');
        // } finally {
        //   setLoading(false);
        //   setTimeout(() => {
        //     setSuccessMsg('');
        //     setErrorMsg('');
        //   }, 4000);
        // }
    };

    return (
        <div className="p-4 bg-gray-50 min-h-screen">
            <div className="mb-4 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Patient Profile</h2>
                <button
                    onClick={() => setIsEditing((prev) => !prev)}
                    className="bg-blue-600 text-white px-4 py-1 rounded-md hover:bg-blue-700"
                    disabled={loading}
                >
                    {isEditing ? 'Cancel' : 'Edit Profile'}
                </button>
            </div>

            {/* Notifications */}
            {loading && (
                <div className="mb-4 flex items-center text-blue-600 font-medium">
                    <svg
                        className="animate-spin h-5 w-5 mr-2 text-blue-600"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        ></circle>
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        ></path>
                    </svg>
                    Updating profile...
                </div>
            )}

            {successMsg && (
                <div className="mb-4 text-green-600 bg-green-100 border border-green-300 px-4 py-2 rounded-md">
                    {successMsg}
                </div>
            )}

            {errorMsg && (
                <div className="mb-4 text-red-600 bg-red-100 border border-red-300 px-4 py-2 rounded-md">
                    {errorMsg}
                </div>
            )}

            {/* Avatar */}
            <div className="flex justify-center mb-6">
                {/* <div className="relative w-32 h-32">
          <Image
            src={profileImage}
            alt="Profile Avatar"
            fill
            className="rounded-full object-cover border-4 border-white shadow-lg"
          />
          {isEditing && (
            <label className="absolute bottom-0 right-0 bg-white p-1 rounded-full shadow cursor-pointer">
              <Camera className="w-5 h-5 text-gray-700" />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
                disabled={loading}
              />
            </label>
          )}
        </div> */}
                <AvatarUpload
                    currentAvatar={getAvatarUrl(formData.avatar)}
                    onUpload={handleAvatarUpload}
                />
            </div>

            {/* Form */}
            <form
                onSubmit={handleSubmit}
                className="bg-white rounded-xl shadow-md p-6 space-y-6"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">

                    <Input
                        label="First Name"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        disabled={!isEditing || loading}
                        required
                    />
                    <Input
                        label="Middle Name"
                        name="middleName"
                        value={formData.middleName}
                        onChange={handleChange}
                        disabled={!isEditing || loading}
                        required
                    />
                    <Input
                        label="Last Name"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        disabled={!isEditing || loading}
                        required
                    />
                    <Input
                        label="Mobile"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        disabled={!isEditing || loading}
                        required
                    />
                    <Input
                        label="Email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        disabled
                        required
                    />
                    <Select
                        label="Gender"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        disabled={!isEditing || loading}
                        options={['male', 'female', 'Other']}
                        required
                    />
                    <Input
                        label="Date of Birth"
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        disabled={!isEditing || loading}
                        required
                    />
                    <Select
                        label="Bllod Type"
                        name="bloodType"
                        value={formData.bloodType}
                        onChange={handleChange}
                        disabled={!isEditing || loading}
                        options={['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']}
                        required
                    />                    
                    <Input
                        label="Height (cm)"
                        name="height"
                        value={formData.height}
                        onChange={handleChange}
                        disabled={!isEditing || loading}
                        required
                    />
                    <Input
                        label="Weight (kg)"
                        name="weight"
                        value={formData.weight}
                        onChange={handleChange}
                        disabled={!isEditing || loading}
                        required
                    />
                    <Input
                        label="Address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        disabled={!isEditing || loading}
                        required
                    />

                    <Input type="hidden" name="userId" value={formData.userId} />
                    <Input type="hidden" name="role" value="patient" />
                    <Input type="hidden" name="uuid" value={formData.uuid} />
                    {/* Allergies TextArea */}
                    <div className="col-span-1 md:col-span-2 lg:col-span-3">
                        <label className="block mb-1 text-sm font-medium text-gray-700">Allergies</label>
                        <textarea
                            name="allergies"
                            value={formData.allergies}
                            onChange={handleChange}
                            disabled={!isEditing || loading}
                            rows={3}
                            className={`w-full border rounded-md px-3 py-2 text-sm ${isEditing && !loading ? 'bg-white border-gray-300' : 'bg-gray-100 border-gray-200'
                                }`}
                            placeholder="E.g., Penicillin, peanuts, pollen..."
                        />
                    </div>

                    {/* Medical History TextArea */}
                    <div className="col-span-1 md:col-span-2 lg:col-span-3">
                        <label className="block mb-1 text-sm font-medium text-gray-700">Medical History</label>
                        <textarea
                            name="medicalHistory"
                            value={formData.medicalHistory}
                            onChange={handleChange}
                            disabled={!isEditing || loading}
                            rows={4}
                            className={`w-full border rounded-md px-3 py-2 text-sm ${isEditing && !loading ? 'bg-white border-gray-300' : 'bg-gray-100 border-gray-200'
                                }`}
                            placeholder="E.g., Diabetes, hypertension, surgeries..."
                        />
                    </div>
                </div>

                {isEditing && (
                    <div className="pt-4">
                        <button
                            type="submit"
                            className={`bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 flex items-center justify-center gap-2 disabled:opacity-60`}
                            disabled={loading}
                        >
                            {loading && (
                                <svg
                                    className="animate-spin h-5 w-5 text-white"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                    ></circle>
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                    ></path>
                                </svg>
                            )}
                            Save Changes
                        </button>
                    </div>
                )}
            </form>
        </div>
    );
}
