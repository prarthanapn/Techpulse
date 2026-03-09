'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getCurrentUser, updateUserProfile, uploadAvatar } from '@/lib/firebase/authService';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    displayName: '',
    email: ''
  });
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [removeAvatar, setRemoveAvatar] = useState(false);
  const [avatarLoadError, setAvatarLoadError] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const currentUser = await getCurrentUser();
        if (!currentUser) {
          router.push('/auth/login');
          return;
        }

        setUser(currentUser);
        setFormData({
          displayName: currentUser.displayName || '',
          email: currentUser.email || ''
        });

        // Get additional user data from Firestore
        const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
        if (userDoc.exists()) {
          setUserData(userDoc.data());
        }
      } catch (error) {
        console.error('Error loading user data:', error);
        setError('Failed to load profile data');
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, [router]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setRemoveAvatar(false);
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setAvatarPreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearSelectedAvatar = () => {
    setAvatarFile(null);
    setAvatarPreview('');
    setAvatarLoadError(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setUpdating(true);

    try {
      const profileUpdates = {};
      let avatarError = '';
      const nextDisplayName = formData.displayName.trim();
      let profileUpdated = false;

      // Update display name if changed
      if (nextDisplayName && nextDisplayName !== user.displayName) {
        profileUpdates.displayName = nextDisplayName;
      }

      // Save non-avatar profile fields first so avatar issues don't block name updates
      if (Object.keys(profileUpdates).length > 0) {
        await updateUserProfile(user.uid, profileUpdates);
        profileUpdated = true;
      }

      // Upload avatar if selected
      if (avatarFile) {
        try {
          const avatarURL = await uploadAvatar(user.uid, avatarFile);
          await updateUserProfile(user.uid, { avatar: avatarURL });
          profileUpdated = true;
        } catch (uploadError) {
          console.error('Avatar upload failed:', uploadError);
          avatarError = uploadError?.message || 'Avatar upload failed. Please try again.';
        }
      }

      if (removeAvatar) {
        await updateUserProfile(user.uid, { avatar: '' });
        profileUpdated = true;
      }

      if (profileUpdated) {
        setSuccess(
          avatarError
            ? 'Profile updated, but avatar could not be uploaded.'
            : 'Profile updated successfully!'
        );
        if (avatarError) {
          setError(avatarError);
        }
        clearSelectedAvatar();
        setRemoveAvatar(false);

        // Refresh user data
        const updatedUser = await getCurrentUser();
        setUser(updatedUser);

        // Refresh user data from Firestore
        const updatedUserDoc = await getDoc(doc(db, 'users', user.uid));
        if (updatedUserDoc.exists()) {
          setUserData(updatedUserDoc.data());
        }
      } else if (avatarError) {
        setError(avatarError);
      } else {
        setError('No changes to update');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      setError('Failed to update profile. Please try again.');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const avatarInitial = (
    formData.displayName?.trim() ||
    user.displayName ||
    user.email ||
    'U'
  ).charAt(0).toUpperCase();
  const hasStoredAvatar =
    userData && Object.prototype.hasOwnProperty.call(userData, 'avatar');
  const currentAvatarUrl = hasStoredAvatar
    ? (userData?.avatar || '')
    : (user.photoURL || '');
  const showCurrentAvatarImage = !removeAvatar && !!currentAvatarUrl && !avatarLoadError;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
          <h1 className="text-3xl font-bold text-foreground mb-8 text-center">
            Profile Settings
          </h1>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 rounded-lg bg-green-100 border border-green-200 text-green-800">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Avatar Section */}
            <div className="flex flex-col items-center space-y-4">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-2xl font-bold text-primary-foreground overflow-hidden">
                  {avatarPreview ? (
                    <img
                      src={avatarPreview}
                      alt="Avatar preview"
                      className="w-full h-full object-cover"
                    />
                  ) : showCurrentAvatarImage ? (
                    <img
                      src={currentAvatarUrl}
                      alt="Current avatar"
                      className="w-full h-full object-cover"
                      onError={() => setAvatarLoadError(true)}
                    />
                  ) : (
                    avatarInitial
                  )}
                </div>
                <label className="absolute bottom-0 right-0 bg-primary text-primary-foreground rounded-full p-2 cursor-pointer hover:bg-primary/90 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      setAvatarLoadError(false);
                      handleAvatarChange(e);
                    }}
                    className="hidden"
                  />
                </label>
              </div>
              <p className="text-sm text-muted-foreground">
                Click the + button to change your profile picture
              </p>
              {(avatarPreview || removeAvatar || currentAvatarUrl) && (
                <div className="flex flex-wrap justify-center gap-2">
                  {avatarPreview && (
                    <button
                      type="button"
                      onClick={clearSelectedAvatar}
                      className="px-3 py-1.5 rounded-lg border border-border text-sm text-foreground hover:bg-secondary transition-colors"
                    >
                      Cancel selected image
                    </button>
                  )}
                  {currentAvatarUrl && !avatarPreview && (
                    <button
                      type="button"
                      onClick={() => {
                        setAvatarLoadError(false);
                        setRemoveAvatar((prev) => !prev);
                      }}
                      className="px-3 py-1.5 rounded-lg border border-border text-sm text-foreground hover:bg-secondary transition-colors"
                    >
                      {removeAvatar ? 'Keep current avatar' : 'Remove current avatar'}
                    </button>
                  )}
                </div>
              )}
              {removeAvatar && (
                <p className="text-xs text-muted-foreground">
                  Current avatar will be removed when you click "Update Profile".
                </p>
              )}
            </div>

            {/* Display Name */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Display Name
              </label>
              <input
                type="text"
                name="displayName"
                value={formData.displayName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-border bg-secondary focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Enter your display name"
              />
            </div>

            {/* Email (Read-only) */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                readOnly
                className="w-full px-4 py-3 rounded-lg border border-border bg-secondary/50 text-muted-foreground cursor-not-allowed"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Email cannot be changed
              </p>
            </div>

            {/* Account Info */}
            <div className="bg-secondary/30 rounded-lg p-4">
              <h3 className="text-sm font-medium text-foreground mb-2">Account Information</h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>Role: {userData?.role || 'User'}</p>
                <p>Member since: {userData?.createdAt?.toDate?.()?.toLocaleDateString() || 'N/A'}</p>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={updating}
              className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              {updating ? 'Updating...' : 'Update Profile'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
