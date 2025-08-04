import React, { useState } from 'react'
import {
  Container,
  Typography,
  Box,
  Button,
  Card,
  CardContent,
  Alert,
  CircularProgress
} from '@mui/material'
import DownloadIcon from '@mui/icons-material/Download'
import UploadFileIcon from '@mui/icons-material/UploadFile'
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf'
import { useDropzone } from 'react-dropzone'
import apiService from '../services/apiService'
import { motion } from 'framer-motion'

const CVPage = () => {
  const [cvFile, setCvFile] = useState(null)
  const [uploadStatus, setUploadStatus] = useState(null)
  const [isUploading, setIsUploading] = useState(false)

  const onDrop = async (acceptedFiles) => {
    const file = acceptedFiles[0]
    if (file && file.type === 'application/pdf') {
      setIsUploading(true)
      setUploadStatus(null)
      
      try {
        // Upload CV to backend API
        const formData = new FormData()
        formData.append('cv', file)
        
        const result = await apiService.uploadCV(formData)
        
        setCvFile({
          name: file.name,
          size: file.size,
          url: result.data.file_path, // Server URL from backend
          uploadDate: new Date()
        })
        setUploadStatus({ type: 'success', message: 'CV uploaded successfully!' })
      } catch (err) {
        console.error('Upload error:', err)
        setUploadStatus({ type: 'error', message: 'Failed to upload CV. Please try again.' })
      } finally {
        setIsUploading(false)
      }
    } else {
      setUploadStatus({ type: 'error', message: 'Please upload a PDF file only.' })
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    },
    multiple: false
  })

  const handleDownload = () => {
    if (cvFile?.url) {
      const link = document.createElement('a')
      link.href = cvFile.url
      link.download = cvFile.name || 'CV.pdf'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        sx={{ textAlign: 'center', mb: 6 }}
      >
        <Typography
          variant="h3"
          component="h1"
          sx={{
            mb: 2,
            background: 'linear-gradient(45deg, #1976d2, #dc004e)',
            backgroundClip: 'text',
            textFillColor: 'transparent',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          My CV
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
          View my professional experience, education, and achievements.
          Download the PDF for offline viewing.
        </Typography>
      </Box>

      {/* CV Display Section */}
      {cvFile ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <PictureAsPdfIcon sx={{ mr: 2, fontSize: 30, color: 'error.main' }} />
                  <Box>
                    <Typography variant="h6">{cvFile.name}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      Uploaded on {cvFile.uploadDate.toLocaleDateString()}
                    </Typography>
                  </Box>
                </Box>
                <Button
                  variant="contained"
                  startIcon={<DownloadIcon />}
                  onClick={handleDownload}
                >
                  Download CV
                </Button>
              </Box>

              {/* PDF Viewer */}
              <Box
                sx={{
                  width: '100%',
                  height: '600px',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 1,
                  overflow: 'hidden'
                }}
              >
                <iframe
                  src={cvFile.url}
                  width="100%"
                  height="100%"
                  style={{ border: 'none' }}
                  title="CV PDF Viewer"
                />
              </Box>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card>
            <CardContent>
              <Typography variant="h5" sx={{ mb: 3, textAlign: 'center' }}>
                Upload Your CV
              </Typography>
              
              {/* Upload Status */}
              {uploadStatus && (
                <Alert severity={uploadStatus.type} sx={{ mb: 3 }}>
                  {uploadStatus.message}
                </Alert>
              )}

              {/* Drop Zone */}
              <Box
                {...getRootProps()}
                sx={{
                  border: '2px dashed',
                  borderColor: isDragActive ? 'primary.main' : 'grey.300',
                  borderRadius: 2,
                  p: 6,
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease-in-out',
                  bgcolor: isDragActive ? 'action.hover' : 'transparent',
                  '&:hover': {
                    borderColor: 'primary.main',
                    bgcolor: 'action.hover'
                  }
                }}
              >
                <input {...getInputProps()} />
                
                {isUploading ? (
                  <Box>
                    <CircularProgress sx={{ mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">
                      Uploading CV...
                    </Typography>
                  </Box>
                ) : (
                  <Box>
                    <UploadFileIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="h6" sx={{ mb: 1 }}>
                      {isDragActive ? 'Drop your CV here' : 'Drag & drop your CV here'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      or click to select a file
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      PDF files only, max 10MB
                    </Typography>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Sample CV Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Card sx={{ mt: 4 }}>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Professional Highlights
            </Typography>
            <Typography variant="body1" paragraph>
              • 4+ years of full-stack development experience
            </Typography>
            <Typography variant="body1" paragraph>
              • Expertise in React.js, Node.js, and PostgreSQL
            </Typography>
            <Typography variant="body1" paragraph>
              • Led development teams and delivered scalable web applications
            </Typography>
            <Typography variant="body1" paragraph>
              • Strong background in modern web technologies and best practices
            </Typography>
            <Typography variant="body1">
              • Continuous learner with passion for innovative solutions
            </Typography>
          </CardContent>
        </Card>
      </motion.div>
    </Container>
  )
}

export default CVPage
