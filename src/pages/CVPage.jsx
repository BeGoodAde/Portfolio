import { useState, useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { cvApi } from '../services/apiService';

function CVPage() {
  const [uploadedCV, setUploadedCV] = useState(null);
  const [profileImage, setProfileImage] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteMessage, setDeleteMessage] = useState('');

  // Handle clipboard paste for images
  useEffect(() => {
    // Load existing profile image from localStorage
    const savedProfile = localStorage.getItem('profileImage');
    if (savedProfile) {
      try {
        const parsedProfile = JSON.parse(savedProfile);
        setProfileImage(parsedProfile);
      } catch (error) {
        console.error('Error loading saved profile:', error);
      }
    }

    const handlePaste = async (e) => {
      const clipboardItems = e.clipboardData?.items;
      if (!clipboardItems) return;

      for (let i = 0; i < clipboardItems.length; i++) {
        const item = clipboardItems[i];
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            await handleImageUpload(file);
          }
        }
      }
    };

    document.addEventListener('paste', handlePaste);
    return () => document.removeEventListener('paste', handlePaste);
  }, []);

  // Handle image upload (from both drag-drop and paste)
  const handleImageUpload = async (file) => {
    setIsUploading(true);
    setDeleteMessage('');
    
    try {
      // Create a proper file object if needed
      const imageFile = file instanceof File ? file : 
        new File([file], `pasted-image-${Date.now()}.png`, { type: 'image/png' });

      // Try to upload to server first
      try {
        const result = await cvApi.uploadProfileImage(imageFile);
        if (result.success) {
          const imageData = {
            name: result.filename,
            originalName: result.originalName || imageFile.name,
            url: `http://localhost:3001${result.url}`,
            size: result.size,
            isServerUploaded: true
          };
          setProfileImage(imageData);
          // Save to localStorage for use across the app
          localStorage.setItem('profileImage', JSON.stringify(imageData));
          setDeleteMessage('✅ Profile image uploaded to server successfully');
          setTimeout(() => setDeleteMessage(''), 3000);
          return;
        }
      } catch (serverError) {
        console.warn('Server upload failed, using local storage:', serverError);
      }

      // Fallback to local storage if server is not available
      const reader = new FileReader();
      reader.onload = (e) => {
        const localImageData = {
          name: `local-${imageFile.name}`,
          originalName: imageFile.name,
          url: e.target.result,
          size: imageFile.size,
          isServerUploaded: false,
          localFile: imageFile
        };
        
        setProfileImage(localImageData);
        // Save to localStorage for use across the app
        localStorage.setItem('profileImage', JSON.stringify(localImageData));
        setDeleteMessage('✅ Image saved locally (will upload to server when available)');
        setTimeout(() => setDeleteMessage(''), 3000);
      };
      reader.readAsDataURL(imageFile);

    } catch (error) {
      setDeleteMessage(`❌ Error processing image: ${error.message}`);
      setTimeout(() => setDeleteMessage(''), 3000);
    } finally {
      setIsUploading(false);
    }
  };

  // CV Upload handler
  const onDropCV = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file && file.type === 'application/pdf') {
      setIsUploading(true);
      setDeleteMessage('');
      
      try {
        const result = await cvApi.uploadCVFile(file);
        if (result.success) {
          setUploadedCV({
            name: result.filename,
            originalName: result.originalName,
            size: result.size,
            url: `http://localhost:3001${result.url}`
          });
          setDeleteMessage('✅ CV uploaded successfully');
          setTimeout(() => setDeleteMessage(''), 3000);
        } else {
          setDeleteMessage(`❌ Failed to upload CV: ${result.error}`);
          setTimeout(() => setDeleteMessage(''), 3000);
        }
      } catch (error) {
        setDeleteMessage(`❌ Error uploading CV: ${error.message}`);
        setTimeout(() => setDeleteMessage(''), 3000);
      } finally {
        setIsUploading(false);
      }
    } else {
      alert('Please upload a PDF file');
    }
  }, []);

  // Profile Image Upload handler
  const onDropImage = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file && file.type.startsWith('image/')) {
      await handleImageUpload(file);
    } else {
      alert('Please upload an image file');
    }
  }, []);

  // Delete CV file
  const handleDeleteCV = async () => {
    if (!uploadedCV || !uploadedCV.name) return;
    
    if (confirm('Are you sure you want to delete your CV? This action cannot be undone.')) {
      setIsDeleting(true);
      setDeleteMessage('');
      
      try {
        const result = await cvApi.deleteCVFile(uploadedCV.name);
        if (result.success) {
          setUploadedCV(null);
          setDeleteMessage('✅ CV deleted successfully');
        } else {
          setDeleteMessage(`❌ Failed to delete CV: ${result.error}`);
        }
      } catch (error) {
        setDeleteMessage(`❌ Error deleting CV: ${error.message}`);
      } finally {
        setIsDeleting(false);
        setTimeout(() => setDeleteMessage(''), 3000);
      }
    }
  };

  // Delete profile image
  const handleDeleteImage = async () => {
    if (!profileImage || !profileImage.name) return;
    
    if (confirm('Are you sure you want to delete your profile image?')) {
      setIsDeleting(true);
      setDeleteMessage('');
      
      try {
        const result = await cvApi.deleteProfileImage(profileImage.name);
        if (result.success) {
          setProfileImage(null);
          // Clear from localStorage
          localStorage.removeItem('profileImage');
          setDeleteMessage('✅ Profile image deleted successfully');
        } else {
          setDeleteMessage(`❌ Failed to delete image: ${result.error}`);
        }
      } catch (error) {
        // Even if server delete fails, clear local image
        console.warn('Server delete failed:', error.message);
        setProfileImage(null);
        localStorage.removeItem('profileImage');
        setDeleteMessage(`✅ Image removed locally`);
      } finally {
        setIsDeleting(false);
        setTimeout(() => setDeleteMessage(''), 3000);
      }
    }
  };

  // Clear all CV data
  const handleClearAll = async () => {
    if (confirm('Are you sure you want to clear ALL CV data? This will delete your CV file and profile image. This action cannot be undone.')) {
      setIsDeleting(true);
      setDeleteMessage('');
      
      try {
        const result = await cvApi.clearAllCVData();
        if (result.success) {
          setUploadedCV(null);
          setProfileImage(null);
          // Clear from localStorage
          localStorage.removeItem('profileImage');
          setDeleteMessage(`✅ All CV data cleared successfully. ${result.deletedFiles ? `Deleted: ${result.deletedFiles.join(', ')}` : ''}`);
        } else {
          setDeleteMessage(`❌ Failed to clear CV data: ${result.error}`);
        }
      } catch (error) {
        // Even if server clear fails, clear local data
        console.warn('Server clear failed:', error.message);
        setUploadedCV(null);
        setProfileImage(null);
        localStorage.removeItem('profileImage');
        setDeleteMessage(`✅ Local CV data cleared`);
      } finally {
        setIsDeleting(false);
        setTimeout(() => setDeleteMessage(''), 5000);
      }
    }
  };

  const { getRootProps: getCVRootProps, getInputProps: getCVInputProps, isDragActive: isCVDragActive } = useDropzone({
    onDrop: onDropCV,
    accept: {
      'application/pdf': ['.pdf']
    },
    maxFiles: 1
  });

  const { getRootProps: getImageRootProps, getInputProps: getImageInputProps, isDragActive: isImageDragActive } = useDropzone({
    onDrop: onDropImage,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    maxFiles: 1
  });

  return (
    <div>
      <div className="portfolio-header">
        <h1 className="portfolio-title">My CV</h1>
        <p className="portfolio-subtitle">Download or view my professional resume</p>
      </div>

      {/* Delete Message */}
      {deleteMessage && (
        <div className="card" style={{ 
          backgroundColor: deleteMessage.includes('✅') ? '#d4edda' : '#f8d7da',
          color: deleteMessage.includes('✅') ? '#155724' : '#721c24',
          border: `1px solid ${deleteMessage.includes('✅') ? '#c3e6cb' : '#f5c6cb'}`,
          textAlign: 'center',
          marginBottom: '1rem'
        }}>
          <p style={{ margin: '0.5rem 0' }}>{deleteMessage}</p>
        </div>
      )}

      {/* CV Management Controls */}
      {(uploadedCV || profileImage) && (
        <div className="card">
          <h2>🗑️ CV Management</h2>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {uploadedCV && (
              <button
                onClick={handleDeleteCV}
                disabled={isDeleting}
                style={{
                  background: '#dc3545',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  cursor: isDeleting ? 'not-allowed' : 'pointer',
                  fontWeight: '600',
                  opacity: isDeleting ? 0.6 : 1
                }}
              >
                {isDeleting ? '⏳ Deleting...' : '🗑️ Delete CV'}
              </button>
            )}
            
            {profileImage && (
              <button
                onClick={handleDeleteImage}
                disabled={isDeleting}
                style={{
                  background: '#fd7e14',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  cursor: isDeleting ? 'not-allowed' : 'pointer',
                  fontWeight: '600',
                  opacity: isDeleting ? 0.6 : 1
                }}
              >
                {isDeleting ? '⏳ Deleting...' : '🖼️ Delete Image'}
              </button>
            )}
            
            <button
              onClick={handleClearAll}
              disabled={isDeleting}
              style={{
                background: '#6f42c1',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                cursor: isDeleting ? 'not-allowed' : 'pointer',
                fontWeight: '600',
                opacity: isDeleting ? 0.6 : 1
              }}
            >
              {isDeleting ? '⏳ Clearing...' : '🗑️ Clear All Data'}
            </button>
          </div>
          <p style={{ 
            textAlign: 'center', 
            color: 'var(--text-secondary)', 
            fontSize: '0.9rem', 
            marginTop: '1rem' 
          }}>
            ⚠️ Delete operations are permanent and cannot be undone
          </p>
        </div>
      )}

      {/* Profile Image Upload Section */}
      <div className="card">
        <h2>📷 Profile Picture</h2>
        <div style={{ 
          background: '#e3f2fd', 
          border: '1px solid #2196f3', 
          borderRadius: '8px', 
          padding: '0.75rem', 
          marginBottom: '1rem' 
        }}>
          <p style={{ margin: '0', fontSize: '0.9rem', color: '#1976d2' }}>
            💡 <strong>Tip:</strong> You can paste an image directly! Copy any image to your clipboard and press Ctrl+V (Cmd+V on Mac) anywhere on this page.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <div
            {...getImageRootProps()}
            style={{
              border: `2px dashed ${isImageDragActive ? 'var(--text-accent)' : 'var(--border-color)'}`,
              borderRadius: '12px',
              padding: '2rem',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              backgroundColor: isImageDragActive ? 'var(--hover-bg)' : 'transparent',
              minWidth: '200px'
            }}
          >
            <input {...getImageInputProps()} />
            {profileImage ? (
              <div>
                <img 
                  src={profileImage.url} 
                  alt="Profile" 
                  style={{ 
                    width: '150px', 
                    height: '150px', 
                    borderRadius: '50%', 
                    objectFit: 'cover',
                    border: '3px solid var(--text-accent)'
                  }} 
                />
                <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
                  {profileImage.originalName || profileImage.name}
                </p>
              </div>
            ) : (
              <div>
                <p style={{ fontSize: '3rem', margin: '0' }}>📷</p>
                <p>Drag & drop your profile picture here, or click to select</p>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Supports: JPG, PNG, GIF, WebP
                </p>
              </div>
            )}
          </div>

          {profileImage && (
            <div style={{ textAlign: 'left' }}>
              <h3>Profile Image Uploaded!</h3>
              <p>✅ Ready for CV display</p>
              <button 
                onClick={() => setProfileImage(null)}
                style={{ 
                  background: 'var(--accent-blue)', 
                  color: 'var(--text-primary)',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Remove from View
              </button>
            </div>
          )}
        </div>
      </div>

      {/* CV Upload Section */}
      <div className="card">
        <h2>📄 CV Document</h2>
        <div
          {...getCVRootProps()}
          style={{
            border: `2px dashed ${isCVDragActive ? 'var(--text-accent)' : 'var(--border-color)'}`,
            borderRadius: '12px',
            padding: '3rem',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            backgroundColor: isCVDragActive ? 'var(--hover-bg)' : 'transparent'
          }}
        >
          <input {...getCVInputProps()} />
          {isUploading ? (
            <div>
              <p style={{ fontSize: '2rem' }}>⏳</p>
              <p>Uploading your CV...</p>
            </div>
          ) : uploadedCV ? (
            <div>
              <p style={{ fontSize: '3rem', margin: '0' }}>📄</p>
              <h3>CV Uploaded Successfully!</h3>
              <p><strong>{uploadedCV.name}</strong></p>
              <p>Size: {(uploadedCV.size / 1024 / 1024).toFixed(2)} MB</p>
              <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a 
                  href={uploadedCV.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ 
                    background: 'var(--text-accent)', 
                    color: 'white', 
                    padding: '0.75rem 1.5rem', 
                    borderRadius: '8px', 
                    textDecoration: 'none',
                    fontWeight: '600'
                  }}
                >
                  📖 View CV
                </a>
                <a 
                  href={uploadedCV.url} 
                  download={uploadedCV.name}
                  style={{ 
                    background: 'var(--accent-blue)', 
                    color: 'white', 
                    padding: '0.75rem 1.5rem', 
                    borderRadius: '8px', 
                    textDecoration: 'none',
                    fontWeight: '600'
                  }}
                >
                  💾 Download
                </a>
                <button
                  onClick={() => setUploadedCV(null)}
                  style={{ 
                    background: '#6c757d', 
                    color: 'white', 
                    border: 'none',
                    padding: '0.75rem 1.5rem', 
                    borderRadius: '8px', 
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  ❌ Remove from View
                </button>
              </div>
            </div>
          ) : (
            <div>
              <p style={{ fontSize: '3rem', margin: '0' }}>📄</p>
              <p>Drag & drop your CV here, or click to select files</p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Only PDF files are accepted
              </p>
            </div>
          )}
        </div>
      </div>

      {/* CV Information */}
      <div className="card">
        <h2>📋 CV Highlights</h2>
        <div style={{ textAlign: 'left', maxWidth: '800px', margin: '0 auto' }}>
          <h3>🎓 Education & Certifications</h3>
          <p>Academic background and professional certifications in computer science and software development</p>
          
          <h3>💼 Professional Experience</h3>
          <p>Detailed work history showcasing full-stack development and IoT project experience</p>
          
          <h3>🛠 Technical Skills</h3>
          <p>Comprehensive list of programming languages, frameworks, and tools mastered</p>
          
          <h3>🏆 Projects & Achievements</h3>
          <p>Notable projects and professional accomplishments in web development and IoT</p>
        </div>
      </div>
    </div>
  );
}

export default CVPage;