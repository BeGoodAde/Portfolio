import { useState, useEffect } from 'react';
import { ProfileContext } from './ProfileContextDefinition';

// Profile provider component
export default function ProfileProvider({ children }) {
  const [profileImage, setProfileImage] = useState(null);

  // Load profile image from localStorage on app start
  useEffect(() => {
    const savedProfile = localStorage.getItem('profileImage');
    if (savedProfile) {
      try {
        const parsedProfile = JSON.parse(savedProfile);
        setProfileImage(parsedProfile);
      } catch (error) {
        console.error('Error loading saved profile:', error);
      }
    }
  }, []);

  // Save profile image to localStorage whenever it changes
  useEffect(() => {
    if (profileImage) {
      localStorage.setItem('profileImage', JSON.stringify(profileImage));
    } else {
      localStorage.removeItem('profileImage');
    }
  }, [profileImage]);

  const updateProfileImage = (imageData) => {
    setProfileImage(imageData);
  };

  const clearProfileImage = () => {
    setProfileImage(null);
  };

  return (
    <ProfileContext.Provider value={{
      profileImage,
      updateProfileImage,
      clearProfileImage
    }}>
      {children}
    </ProfileContext.Provider>
  );
}
