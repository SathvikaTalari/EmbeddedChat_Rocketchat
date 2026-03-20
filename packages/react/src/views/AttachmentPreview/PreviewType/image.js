import React from 'react';
import PropTypes from 'prop-types';
import { Box, useTheme } from '@embeddedchat/ui-elements';

function PreviewImage({ previewURL }) {
  const { theme } = useTheme();
  return (
    <Box>
      <img
        src={previewURL}
        alt="Preview"
        style={{
          maxWidth: '90%',
          objectFit: 'contain',
          borderRadius: theme.radius,
        }}
        onError={(e) => {
          console.error('[v0] Failed to load image preview:', e);
        }}
      />
    </Box>
  );
}

export default PreviewImage;

PreviewImage.propTypes = {
  previewURL: PropTypes.string,
};
