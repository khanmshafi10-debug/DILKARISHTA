import React, { useState } from 'react';
import { UserProfile, PhotoPrivacy } from '../types';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  Camera, 
  Sparkles, 
  Upload, 
  ShieldCheck, 
  User, 
  GraduationCap, 
  Users, 
  Heart, 
  Lock,
  EyeOff,
  Trash2,
  Plus
} from 'lucide-react';

interface ProfileWizardProps {
  isOpen?: boolean;
  onClose: () => void;
}

export const ProfileWizard: React.FC<ProfileWizardProps> = ({ isOpen = true, onClose }) => {
  const { currentUser, setCurrentUser, showToast } = useApp();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<UserProfile>({ ...currentUser });
  const [isGeneratingBio, setIsGeneratingBio] = useState(false);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');

  if (isOpen === false) return null;

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFamilyChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      familyDetails: {
        ...prev.familyDetails,
        [field]: value
      }
    }));
  };

  const handlePartnerPrefChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      partnerPreferences: {
        ...prev.partnerPreferences,
        [field]: value
      }
    }));
  };

  const handleAddPhoto = () => {
    if (!newPhotoUrl.trim()) return;
    const newPh = {
      id: `p-${Date.now()}`,
      url: newPhotoUrl.trim(),
      isPrimary: formData.photos.length === 0,
      isApproved: true,
      caption: 'Uploaded photo'
    };
    setFormData(prev => ({
      ...prev,
      photos: [...prev.photos, newPh]
    }));
    setNewPhotoUrl('');
    showToast('Photo added to your biodata gallery!', 'success');
  };

  const handleRemovePhoto = (photoId: string) => {
    if (formData.photos.length <= 1) {
      showToast('You must keep at least 1 verified profile photo.', 'info');
      return;
    }
    setFormData(prev => ({
      ...prev,
      photos: prev.photos.filter(p => p.id !== photoId)
    }));
  };

  const handleSetPrimary = (photoId: string) => {
    setFormData(prev => ({
      ...prev,
      photos: prev.photos.map(p => ({
        ...p,
        isPrimary: p.id === photoId
      }))
    }));
  };

  const handleAIBioGenerate = () => {
    setIsGeneratingBio(true);
    setTimeout(() => {
      const generated = `Assalam-o-Alaikum! I am ${formData.name}, a dedicated and empathetic ${formData.occupation} based in ${formData.city}. Aligned with Islamic traditions, I strive to balance professional ambition with a strong spiritual foundation and family values. Outside of work, I enjoy ${formData.hobbies.join(', ') || 'reading, travelling, and spending quality time with family'}. Seeking a sincere, pious, and educated partner with mutual respect to embark upon this beautiful lifelong journey of Sunnah.`;
      setFormData(prev => ({ ...prev, aboutMe: generated }));
      setIsGeneratingBio(false);
      showToast('✨ Matrimonial Bio generated with AI assistance!', 'success');
    }, 900);
  };

  const handleSaveAndFinish = () => {
    setCurrentUser(formData);
    showToast('🎉 Your Matrimonial Biodata has been saved and 100% updated!', 'success');
    onClose();
  };

  const steps = [
    { num: 1, title: 'Basic & Account' },
    { num: 2, title: 'Career & Education' },
    { num: 3, title: 'Religion & Family' },
    { num: 4, title: 'Lifestyle & Deen' },
    { num: 5, title: 'Partner Expectations' },
    { num: 6, title: 'Photos & Privacy' }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-900 to-rose-800 text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold font-serif">Matrimonial Biodata & Profile Wizard</h2>
            <p className="text-xs text-rose-200">Step {step} of 6: {steps[step - 1].title}</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-rose-950/20 h-1.5 flex">
          {steps.map((s) => (
            <div
              key={s.num}
              className={`h-full flex-1 transition-all duration-300 ${
                s.num <= step ? 'bg-rose-600' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>

        {/* Body Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* STEP 1: Basic & Account */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Full Candidate Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    placeholder="e.g. Muhammad Shafi Khan"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Profile Created By *</label>
                  <select
                    value={formData.createdFor}
                    onChange={(e) => handleInputChange('createdFor', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  >
                    <option value="self">Self (Candidate)</option>
                    <option value="son">Parents for Son</option>
                    <option value="daughter">Parents for Daughter</option>
                    <option value="brother">Brother</option>
                    <option value="sister">Sister</option>
                    <option value="relative">Relative / Guardian</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Gender *</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => handleInputChange('gender', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  >
                    <option value="male">Male (Groom)</option>
                    <option value="female">Female (Bride)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Date of Birth / Age *</label>
                  <div className="flex gap-2">
                    <input
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => {
                        handleInputChange('dateOfBirth', e.target.value);
                        const birthYear = new Date(e.target.value).getFullYear();
                        if (birthYear) handleInputChange('age', 2026 - birthYear);
                      }}
                      className="flex-1 text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    />
                    <input
                      type="number"
                      value={formData.age}
                      onChange={(e) => handleInputChange('age', parseInt(e.target.value) || 25)}
                      className="w-20 text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      placeholder="Age"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Marital Status *</label>
                  <select
                    value={formData.maritalStatus}
                    onChange={(e) => handleInputChange('maritalStatus', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  >
                    <option value="never_married">Never Married</option>
                    <option value="divorced">Divorced</option>
                    <option value="widowed">Widowed</option>
                    <option value="annulled">Annulled</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">City & Country *</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      className="text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      placeholder="City (e.g. Lahore)"
                    />
                    <input
                      type="text"
                      value={formData.country}
                      onChange={(e) => handleInputChange('country', e.target.value)}
                      className="text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      placeholder="Country (e.g. Pakistan)"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Verified Mobile Number *</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    placeholder="+92 300 XXXXXXX"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Email Address *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    placeholder="email@domain.com"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Career & Education */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Highest Degree / Education *</label>
                  <input
                    type="text"
                    value={formData.highestEducation}
                    onChange={(e) => handleInputChange('highestEducation', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    placeholder="e.g. MBBS, M.S. Software Engineering, MBA, CA"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Institute / University *</label>
                  <input
                    type="text"
                    value={formData.educationInstitute}
                    onChange={(e) => handleInputChange('educationInstitute', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    placeholder="e.g. LUMS, NUST, King Edward Medical, LSE"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Occupation / Designation *</label>
                  <input
                    type="text"
                    value={formData.occupation}
                    onChange={(e) => handleInputChange('occupation', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    placeholder="e.g. Senior Software Architect, Resident Doctor"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Employment Sector *</label>
                  <select
                    value={formData.employedIn}
                    onChange={(e) => handleInputChange('employedIn', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  >
                    <option value="private_company">Private Corporate Sector</option>
                    <option value="government">Government / Civil Bureaucracy / CSS</option>
                    <option value="business_owner">Business Owner / Industrialist</option>
                    <option value="self_employed">Self Employed / Consultant / Doctor</option>
                    <option value="defense">Armed Forces / Defense</option>
                    <option value="not_working">Homemaker / Not Working</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Company / Organization</label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => handleInputChange('companyName', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    placeholder="e.g. Global Tech Solutions, Mayo Hospital"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Annual Package / Income *</label>
                  <input
                    type="text"
                    value={formData.annualIncome}
                    onChange={(e) => handleInputChange('annualIncome', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    placeholder="e.g. PKR 45-60 Lakhs or $120,000 USD"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Religion & Family Background */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Religion & Sect *</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={formData.religion}
                      onChange={(e) => handleInputChange('religion', e.target.value)}
                      className="text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      placeholder="Religion (Islam)"
                    />
                    <input
                      type="text"
                      value={formData.sect}
                      onChange={(e) => handleInputChange('sect', e.target.value)}
                      className="text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      placeholder="Sect (Sunni / Shia / Ahle Hadith)"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Caste / Clan *</label>
                  <input
                    type="text"
                    value={formData.caste}
                    onChange={(e) => handleInputChange('caste', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    placeholder="e.g. Khan, Malik, Syed, Sheikh, Rajput, Chaudhry"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Father's Occupation</label>
                  <input
                    type="text"
                    value={formData.familyDetails.fatherOccupation}
                    onChange={(e) => handleFamilyChange('fatherOccupation', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    placeholder="e.g. Retired Civil Engineer / Business Owner"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Mother's Occupation</label>
                  <input
                    type="text"
                    value={formData.familyDetails.motherOccupation}
                    onChange={(e) => handleFamilyChange('motherOccupation', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    placeholder="e.g. Homemaker / Educationist"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Family Setup & Values</label>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={formData.familyDetails.familyType}
                      onChange={(e) => handleFamilyChange('familyType', e.target.value)}
                      className="text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    >
                      <option value="nuclear">Nuclear Family</option>
                      <option value="joint">Joint Family</option>
                    </select>
                    <select
                      value={formData.familyDetails.familyValues}
                      onChange={(e) => handleFamilyChange('familyValues', e.target.value)}
                      className="text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    >
                      <option value="moderate">Moderate Values</option>
                      <option value="traditional">Traditional Values</option>
                      <option value="religious">Religious Values</option>
                      <option value="liberal">Liberal Values</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Brothers & Sisters</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={formData.familyDetails.brothers}
                      onChange={(e) => handleFamilyChange('brothers', parseInt(e.target.value) || 0)}
                      className="text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      placeholder="Brothers count"
                    />
                    <input
                      type="number"
                      value={formData.familyDetails.sisters}
                      onChange={(e) => handleFamilyChange('sisters', parseInt(e.target.value) || 0)}
                      className="text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      placeholder="Sisters count"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Lifestyle & Deen */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Height *</label>
                  <input
                    type="text"
                    value={formData.height}
                    onChange={(e) => handleInputChange('height', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    placeholder="e.g. 5 ft 10 in (178 cm)"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Religious Practice *</label>
                  <select
                    value={formData.religiousPractice}
                    onChange={(e) => handleInputChange('religiousPractice', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  >
                    <option value="practicing">Practicing (Prays regularly)</option>
                    <option value="very_practicing">Very Practicing (Strict Sunnah)</option>
                    <option value="moderate">Moderate Muslim</option>
                    <option value="spiritual">Spiritual</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Diet Preference</label>
                  <select
                    value={formData.diet}
                    onChange={(e) => handleInputChange('diet', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  >
                    <option value="halal_only">Strictly Halal Only</option>
                    <option value="non_vegetarian">Non-Vegetarian</option>
                    <option value="vegetarian">Vegetarian</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Smoking Habit</label>
                  <select
                    value={formData.smoking}
                    onChange={(e) => handleInputChange('smoking', e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  >
                    <option value="no">Non-Smoker</option>
                    <option value="occasionally">Occasionally</option>
                    <option value="yes">Smoker</option>
                  </select>
                </div>
              </div>

              {/* Bio generator */}
              <div className="pt-2">
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-700">About Candidate & Bio</label>
                  <button
                    type="button"
                    onClick={handleAIBioGenerate}
                    disabled={isGeneratingBio}
                    className="text-[11px] text-rose-600 hover:text-rose-700 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3 text-amber-500" />
                    <span>{isGeneratingBio ? 'Drafting with AI...' : 'Auto-Generate AI Bio'}</span>
                  </button>
                </div>
                <textarea
                  rows={4}
                  value={formData.aboutMe}
                  onChange={(e) => handleInputChange('aboutMe', e.target.value)}
                  className="w-full text-xs p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none leading-relaxed font-sans"
                  placeholder="Share a brief introduction about candidate's temperament, lifestyle, interests, and aspirations..."
                ></textarea>
              </div>
            </div>
          )}

          {/* STEP 5: Partner Preferences */}
          {step === 5 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Acceptable Age Range (Years)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={formData.partnerPreferences.ageRange[0]}
                      onChange={(e) => handlePartnerPrefChange('ageRange', [parseInt(e.target.value) || 20, formData.partnerPreferences.ageRange[1]])}
                      className="w-20 text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      placeholder="Min"
                    />
                    <span className="text-xs text-slate-400">to</span>
                    <input
                      type="number"
                      value={formData.partnerPreferences.ageRange[1]}
                      onChange={(e) => handlePartnerPrefChange('ageRange', [formData.partnerPreferences.ageRange[0], parseInt(e.target.value) || 40])}
                      className="w-20 text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                      placeholder="Max"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Open to Relocation?</label>
                  <select
                    value={formData.partnerPreferences.willingToRelocate ? 'yes' : 'no'}
                    onChange={(e) => handlePartnerPrefChange('willingToRelocate', e.target.value === 'yes')}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  >
                    <option value="yes">Yes, Willing to Relocate Nationally / Abroad</option>
                    <option value="no">Prefers to Settle in Current City</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Preferred Professions / Sectors</label>
                  <input
                    type="text"
                    value={formData.partnerPreferences.professions.join(', ')}
                    onChange={(e) => handlePartnerPrefChange('professions', e.target.value.split(',').map(s => s.trim()))}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    placeholder="Doctor, Software Engineer, CA, Corporate, Bureaucrat"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Preferred Cities / Countries</label>
                  <input
                    type="text"
                    value={formData.partnerPreferences.cities.join(', ')}
                    onChange={(e) => handlePartnerPrefChange('cities', e.target.value.split(',').map(s => s.trim()))}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    placeholder="Lahore, Islamabad, Karachi, Dubai, London, Dallas"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: Photos & High-End Privacy */}
          {step === 6 && (
            <div className="space-y-6">
              {/* Photo Privacy Selector */}
              <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-rose-600" />
                  <h4 className="text-xs font-bold text-rose-950 uppercase tracking-wider">
                    Photo Privacy & Blur Protection (Dil Ka Rishta Security Standard)
                  </h4>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => handleInputChange('photoPrivacy', 'public')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      formData.photoPrivacy === 'public'
                        ? 'border-rose-600 bg-white shadow-sm ring-1 ring-rose-500'
                        : 'border-slate-200 bg-white/70 hover:bg-white'
                    }`}
                  >
                    <span className="text-xs font-bold text-slate-900 block">Public Visible</span>
                    <span className="text-[11px] text-slate-500 mt-0.5 block">Visible to all 100% verified members</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleInputChange('photoPrivacy', 'blurred')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      formData.photoPrivacy === 'blurred'
                        ? 'border-rose-600 bg-white shadow-sm ring-1 ring-rose-500'
                        : 'border-slate-200 bg-white/70 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <EyeOff className="w-3.5 h-3.5 text-rose-600" />
                      <span className="text-xs font-bold text-slate-900">Photo Blur Shield</span>
                    </div>
                    <span className="text-[11px] text-slate-500 mt-0.5 block">Blurred until you accept a Rishta proposal</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleInputChange('photoPrivacy', 'request_only')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      formData.photoPrivacy === 'request_only'
                        ? 'border-rose-600 bg-white shadow-sm ring-1 ring-rose-500'
                        : 'border-slate-200 bg-white/70 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-amber-600" />
                      <span className="text-xs font-bold text-slate-900">On-Request Only</span>
                    </div>
                    <span className="text-[11px] text-slate-500 mt-0.5 block">Revealed strictly upon mutual family consent</span>
                  </button>
                </div>
              </div>

              {/* Photo Gallery Grid */}
              <div className="space-y-3">
                <label className="text-xs font-semibold text-slate-700 block">Current Biodata Photos</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {formData.photos.map((ph) => (
                    <div key={ph.id} className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 group bg-slate-100">
                      <img src={ph.url} alt="" className="w-full h-full object-cover" />
                      {ph.isPrimary && (
                        <span className="absolute top-2 left-2 bg-rose-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                          Primary
                        </span>
                      )}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                        {!ph.isPrimary && (
                          <button
                            type="button"
                            onClick={() => handleSetPrimary(ph.id)}
                            className="p-1.5 bg-white text-slate-800 rounded-lg text-[10px] font-bold hover:bg-rose-50"
                          >
                            Set Primary
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleRemovePhoto(ph.id)}
                          className="p-1.5 bg-rose-600 text-white rounded-lg hover:bg-rose-700"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add Photo by URL or Preset */}
                <div className="pt-2 flex gap-2">
                  <input
                    type="url"
                    value={newPhotoUrl}
                    onChange={(e) => setNewPhotoUrl(e.target.value)}
                    placeholder="Enter image URL or select from verified presets..."
                    className="flex-1 text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddPhoto}
                    className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Photo</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-white rounded-xl border border-slate-300 flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
          ) : (
            <div></div>
          )}

          {step < 6 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <span>Next Step</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSaveAndFinish}
              className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Save & Publish Biodata</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
