import { useState } from 'react';

function ImageUpload() {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('/opentowork.png');
  const [isUploading, setIsUploading] = useState(false);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }

      setIsUploading(true);
      
      // Create preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
        setUploadedImage(file);
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveImage = async () => {
    if (!uploadedImage) {
      alert('Please select an image first');
      return;
    }

    try {
      setIsUploading(true);
      
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('image', uploadedImage);
      
      // In a real application, you would send this to your backend
      // For now, we'll simulate the upload
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      alert('✅ Image uploaded successfully! Your #OPENTOWORK image is now live on your portfolio.');
      setIsUploading(false);
      
    } catch (error) {
      console.error('Upload failed:', error);
      alert('❌ Upload failed. Please try again.');
      setIsUploading(false);
    }
  };

  const handleRemoveImage = () => {
    setUploadedImage(null);
    setImagePreview('/opentowork.png');
    // Clear the file input
    const fileInput = document.getElementById('imageUpload');
    if (fileInput) fileInput.value = '';
  };

  return (
    <div className="card" style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <h2>🖼️ Upload Your #OPENTOWORK Image</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Upload your LinkedIn-style #OPENTOWORK image to display on your portfolio homepage. 
        This will replace the current placeholder image.
      </p>

      {/* Image Preview */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        marginBottom: '2rem' 
      }}>
        <div style={{ textAlign: 'center' }}>
          <img
            src={imagePreview}
            alt="Open to Work Preview"
            style={{
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              border: '3px solid var(--text-accent)',
              boxShadow: '0 8px 25px rgba(46, 125, 193, 0.3)',
              objectFit: 'cover',
              marginBottom: '1rem'
            }}
            onError={(e) => {
              e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iMTAwIiBmaWxsPSIjZjNmNGY2Ii8+Cjx0ZXh0IHg9IjEwMCIgeT0iMTA1IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOWNhM2FmIiBmb250LXNpemU9IjE0IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiPk5vIEltYWdlPC90ZXh0Pgo8L3N2Zz4K';
            }}
          />
          <p style={{ 
            color: 'var(--text-secondary)', 
            fontSize: '0.9rem',
            margin: '0'
          }}>
            Preview of your #OPENTOWORK image
          </p>
        </div>
      </div>

      {/* Upload Controls */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <label 
            htmlFor="imageUpload"
            style={{
              display: 'inline-block',
              background: 'var(--text-accent)',
              color: 'white',
              padding: '0.75rem 2rem',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600',
              border: 'none',
              transition: 'all 0.3s ease'
            }}
          >
            📁 Choose Image File
          </label>
          <input
            id="imageUpload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: 'none' }}
          />
        </div>

        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={handleSaveImage}
            disabled={!uploadedImage || isUploading}
            style={{
              background: uploadedImage && !isUploading ? '#22c55e' : '#94a3b8',
              color: 'white',
              padding: '0.75rem 1.5rem',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: uploadedImage && !isUploading ? 'pointer' : 'not-allowed',
              transition: 'all 0.3s ease'
            }}
          >
            {isUploading ? '⏳ Uploading...' : '💾 Save Image'}
          </button>

          <button
            onClick={handleRemoveImage}
            disabled={!uploadedImage || isUploading}
            style={{
              background: uploadedImage && !isUploading ? '#ef4444' : '#94a3b8',
              color: 'white',
              padding: '0.75rem 1.5rem',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: uploadedImage && !isUploading ? 'pointer' : 'not-allowed',
              transition: 'all 0.3s ease'
            }}
          >
            🗑️ Remove
          </button>
        </div>

        {/* Upload Guidelines */}
        <div style={{ 
          marginTop: '2rem',
          padding: '1rem',
          background: 'rgba(46, 125, 193, 0.1)',
          borderRadius: '8px',
          border: '1px solid var(--text-accent)'
        }}>
          <h4 style={{ color: 'var(--text-accent)', marginBottom: '0.5rem' }}>
            📋 Upload Guidelines
          </h4>
          <ul style={{ 
            textAlign: 'left', 
            color: 'var(--text-secondary)',
            fontSize: '0.9rem',
            margin: '0',
            paddingLeft: '1.5rem'
          }}>
            <li>Supported formats: JPG, PNG, GIF, WebP</li>
            <li>Maximum file size: 5MB</li>
            <li>Recommended: Square aspect ratio (1:1)</li>
            <li>Optimal size: 400x400 pixels or larger</li>
            <li>LinkedIn-style #OPENTOWORK images work best</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ImageUpload;
