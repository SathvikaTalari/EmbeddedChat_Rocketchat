import React from 'react';
import { css } from '@emotion/react';
import { Box, Icon, useTheme } from '@embeddedchat/ui-elements';

const AttachmentPreview = ({ attachment, sequential = false }) => {
  const theme = useTheme();

  if (!attachment) return null;

  const isImage = attachment.type?.startsWith('image/');
  const isVideo = attachment.type?.startsWith('video/');
  const isAudio = attachment.type?.startsWith('audio/');

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes, k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const styles = css`
    .attachment-container {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-top: 0.5rem;
      margin-bottom: 0.5rem;
    }

    .attachment-image {
      max-width: 300px;
      max-height: 400px;
      border-radius: ${theme.radius};
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
      cursor: pointer;
      transition: transform 0.2s ease;

      &:hover {
        transform: scale(1.02);
      }

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
    }

    .attachment-video {
      max-width: 400px;
      border-radius: ${theme.radius};
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);

      video {
        width: 100%;
        height: auto;
        display: block;
      }
    }

    .attachment-audio {
      max-width: 400px;
      border-radius: ${theme.radius};
      overflow: hidden;

      audio {
        width: 100%;
        display: block;
      }
    }

    .attachment-file {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      background-color: ${theme.colors.secondary};
      border: 1px solid ${theme.colors.border};
      border-radius: ${theme.radius};
      cursor: pointer;
      transition: background-color 0.2s ease;
      max-width: 400px;

      &:hover {
        background-color: ${theme.colors.background};
      }
    }

    .attachment-file-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      min-width: 40px;
      border-radius: ${theme.radius};
      background-color: ${theme.colors.primary}20;
      color: ${theme.colors.primary};
    }

    .attachment-file-info {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
    }

    .attachment-file-name {
      font-weight: 600;
      font-size: 0.875rem;
      color: ${theme.colors.foreground};
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .attachment-file-size {
      font-size: 0.75rem;
      color: ${theme.colors.accentForeground};
    }

    .attachment-file-download {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      min-width: 32px;
      color: ${theme.colors.primary};
      cursor: pointer;
      transition: transform 0.2s ease;

      &:hover {
        transform: scale(1.1);
      }
    }

    .attachment-title {
      font-weight: 600;
      font-size: 0.875rem;
      color: ${theme.colors.foreground};
      margin-bottom: 0.25rem;
    }

    .attachment-description {
      font-size: 0.8125rem;
      color: ${theme.colors.accentForeground};
      margin-bottom: 0.5rem;
    }
  `;

  const getFileIcon = () => {
    if (isImage) return 'image';
    if (isVideo) return 'video-recorder';
    if (isAudio) return 'mic';
    return 'file';
  };

  const handleDownload = () => {
    if (attachment.url) {
      const a = document.createElement('a');
      a.href = attachment.url;
      a.download = attachment.name || 'download';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  return (
    <Box css={styles} className="ec-attachment-preview">
      <div className="attachment-container">
        {isImage && attachment.url && (
          <div className="attachment-image">
            <img
              src={attachment.url}
              alt={attachment.name}
              loading="lazy"
            />
          </div>
        )}

        {isVideo && attachment.url && (
          <div className="attachment-video">
            <video controls>
              <source src={attachment.url} type={attachment.type} />
              Your browser does not support the video tag.
            </video>
          </div>
        )}

        {isAudio && attachment.url && (
          <div className="attachment-audio">
            <audio controls>
              <source src={attachment.url} type={attachment.type} />
              Your browser does not support the audio tag.
            </audio>
          </div>
        )}

        {!isImage && !isVideo && !isAudio && (
          <div className="attachment-file">
            <div className="attachment-file-icon">
              <Icon name={getFileIcon()} size="medium" />
            </div>
            <div className="attachment-file-info">
              <div className="attachment-file-name">
                {attachment.name}
              </div>
              <div className="attachment-file-size">
                {formatFileSize(attachment.size)}
              </div>
            </div>
            <div
              className="attachment-file-download"
              onClick={handleDownload}
              title="Download file"
            >
              <Icon name="download" size="medium" />
            </div>
          </div>
        )}

        {attachment.title && !isImage && (
          <div className="attachment-title">{attachment.title}</div>
        )}

        {attachment.description && !isImage && (
          <div className="attachment-description">
            {attachment.description}
          </div>
        )}
      </div>
    </Box>
  );
};

export default AttachmentPreview;
