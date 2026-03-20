import React, { useContext } from 'react';
import { Box, Avatar } from '@embeddedchat/ui-elements';
import { filePreviewContainerStyles as styles } from './Files.styles';
import RCContext from '../../context/RCInstance';

const FilePreviewContainer = ({ file }) => {
  const { RCInstance } = useContext(RCContext);
  const host = RCInstance.getHost().replace(/\/$/, '');
  
  // Build the full URL for the file thumbnail/avatar
  const fileUrl = file?.url ? `${host}${file.url}` : '';

  return (
    <Box css={styles.previewContainer}>
      <Avatar url={fileUrl} fallbackIcon="attachment" size="2.25em" />
    </Box>
  );
};

export default FilePreviewContainer;
