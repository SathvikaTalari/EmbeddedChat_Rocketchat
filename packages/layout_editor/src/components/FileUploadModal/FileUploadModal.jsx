import React, { useState, useRef, useEffect } from 'react';
import { css } from '@emotion/react';
import { Box, Modal, Button, Input, useTheme, Icon } from '@embeddedchat/ui-elements';

const FileUploadModal = ({ isOpen, onClose, onUpload }) => {
  const theme = useTheme();
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [preview, setPreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (file) {
      const reader = new FileReader();
      if (file.type.startsWith('image/')) {
        reader.onload = (e) => setPreview(e.target.result);
        reader.readAsDataURL(file);
      } else {
        setPreview(null);
      }
      setFileName(file.name);
    }
  }, [file]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    setTimeout(() => {
      onUpload({
        file,
        name: fileName || file.name,
        type: file.type,
        size: file.size,
      });
      resetModal();
      setIsUploading(false);
    }, 500);
  };

  const resetModal = () => {
    setFile(null);
    setFileName('');
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onClose();
  };

  const styles = css`
    .file-upload-container {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      min-width: 400px;
    }

    .file-preview-area {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 100%;
      aspect-ratio: 16 / 9;
      border: 2px dashed ${theme.colors.border};
      border-radius: ${theme.radius};
      background-color: ${theme.colors.secondary};
      cursor: pointer;
      transition: all 0.2s ease;
      padding: 2rem;

      &:hover {
        border-color: ${theme.colors.primary};
        background-color: ${theme.colors.secondary}CC;
      }
    }

    .file-preview-image {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
      border-radius: ${theme.radius};
    }

    .file-info {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem;
      background-color: ${theme.colors.secondary};
      border-radius: ${theme.radius};
      font-size: 0.875rem;
    }

    .file-icon {
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .file-details {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
    }

    .file-name {
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: ${theme.colors.foreground};
    }

    .file-size {
      font-size: 0.75rem;
      color: ${theme.colors.accentForeground};
    }

    .file-name-input {
      width: 100%;
    }

    .modal-buttons {
      display: flex;
      gap: 0.75rem;
      justify-content: flex-end;
    }

    .upload-progress {
      height: 4px;
      background-color: ${theme.colors.secondary};
      border-radius: 2px;
      overflow: hidden;
    }

    .upload-progress-bar {
      height: 100%;
      background-color: ${theme.colors.primary};
      animation: uploading 1.5s ease-in-out infinite;
    }

    @keyframes uploading {
      0% {
        width: 0%;
      }
      50% {
        width: 100%;
      }
      100% {
        width: 0%;
      }
    }
  `;

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes, k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const getFileIcon = () => {
    if (!file) return 'attachment';
    if (file.type.startsWith('image/')) return 'image';
    if (file.type.startsWith('audio/')) return 'mic';
    if (file.type.startsWith('video/')) return 'video-recorder';
    return 'file';
  };

  return (
    <Modal isOpen={isOpen} onClose={resetModal}>
      <Modal.Header>
        <Modal.Title>Upload File</Modal.Title>
      </Modal.Header>

      <Modal.Content css={styles}>
        <div className="file-upload-container">
          <div
            className="file-preview-area"
            onClick={() => fileInputRef.current?.click()}
          >
            {preview ? (
              <img src={preview} alt="Preview" className="file-preview-image" />
            ) : file ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <Icon
                  name={getFileIcon()}
                  size="large"
                  style={{ color: theme.colors.primary }}
                />
                <span style={{ color: theme.colors.accentForeground }}>
                  File selected
                </span>
              </div>
            ) : (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: theme.colors.accentForeground,
                }}
              >
                <Icon name="attachment" size="large" />
                <span>Click or drag to upload</span>
              </div>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            hidden
            onChange={handleFileChange}
            accept="*"
          />

          {file && (
            <>
              <div className="file-info">
                <div className="file-icon">
                  <Icon name={getFileIcon()} size="large" />
                </div>
                <div className="file-details">
                  <div className="file-name">{file.name}</div>
                  <div className="file-size">{formatFileSize(file.size)}</div>
                </div>
              </div>

              <Input
                label="File name"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                placeholder="Enter file name"
                className="file-name-input"
              />

              {isUploading && (
                <div className="upload-progress">
                  <div className="upload-progress-bar"></div>
                </div>
              )}
            </>
          )}
        </div>
      </Modal.Content>

      <Modal.Footer>
        <Box className="modal-buttons">
          <Button
            onClick={resetModal}
            disabled={isUploading}
            secondary
          >
            Cancel
          </Button>
          <Button
            onClick={handleUpload}
            disabled={!file || isUploading}
            type="primary"
          >
            {isUploading ? 'Uploading...' : 'Upload'}
          </Button>
        </Box>
      </Modal.Footer>
    </Modal>
  );
};

export default FileUploadModal;
