# Testing & Debugging Guide

## Testing the Implementation

### 1. File Upload Functionality

#### Test Case 1.1: Open File Upload Modal
**Steps:**
1. Navigate to chat interface
2. Locate toolbar below message input
3. Click attachment icon (📎)

**Expected Result:**
- Modal dialog appears
- Shows "Upload File" title
- Displays upload area with drag-drop instruction
- Has Cancel and Upload buttons (Upload disabled initially)

**Debug:**
If modal doesn't appear:
```javascript
// Check in browser console
console.log(document.getElementById('file-upload-modal')); 
// Should return the portal div
```

#### Test Case 1.2: Select a File
**Steps:**
1. Open File Upload Modal
2. Click upload area
3. Select any image file (PNG, JPG, etc.)

**Expected Result:**
- File selected
- Image preview appears (for images)
- File name shown below preview
- File size displayed (formatted as KB/MB)
- Upload button becomes enabled

**Debug:**
If preview doesn't show:
```javascript
// In FileUploadModal.jsx, check:
console.log("[v0] File state:", file);
console.log("[v0] Preview URL:", preview);
// Should show file object and preview data URL
```

#### Test Case 1.3: Upload File
**Steps:**
1. Select a file in upload modal
2. (Optional) Modify file name
3. Click Upload button

**Expected Result:**
- Loading animation appears (progress bar)
- Button changes to "Uploading..."
- After 0.5 seconds, modal closes
- File added to last message
- Attachment preview appears in chat

**Debug:**
If file doesn't upload:
```javascript
// Check console logs
// Should see: [v0] File uploaded: {name, type, size, url}
```

---

### 2. Attachment Display

#### Test Case 2.1: Image Display
**Steps:**
1. Upload or view a message with image attachment
2. Image should appear in message
3. Hover over image

**Expected Result:**
- Image displays properly (not broken icon)
- Shows thumbnail with max-width of 300px
- On hover, slightly scales up
- Has drop shadow for depth

**Test Data:**
Sample messages in `messages.json` have image attachments

#### Test Case 2.2: Video Display
**Steps:**
1. Create a message with video attachment
2. View message

**Expected Result:**
- Video player appears (HTML5 video element)
- Shows play/pause controls
- Volume control visible
- Fullscreen button available

**Add Test Video:**
```javascript
attachments: [{
  name: "demo.mp4",
  type: "video/mp4",
  size: 5242880,
  url: "https://example.com/video.mp4"
}]
```

#### Test Case 2.3: Audio Display
**Steps:**
1. Create a message with audio attachment
2. View message

**Expected Result:**
- Audio player appears
- Play/pause controls visible
- Time progress bar shown
- Volume control available

#### Test Case 2.4: Document Display
**Steps:**
1. Create a message with PDF or DOC attachment
2. View message

**Expected Result:**
- Document icon displayed
- File name shown (truncated if long)
- File size displayed (formatted)
- Download button visible
- Download works when clicked

---

### 3. UI/UX Enhancements

#### Test Case 3.1: Input Focus State
**Steps:**
1. Click in message input field
2. Type message
3. Click away

**Expected Result:**
- Input field shows primary color border on focus
- Background has subtle glow
- Field returns to normal when unfocused
- All text is readable

#### Test Case 3.2: Message Hover Effect
**Steps:**
1. View chat messages
2. Hover over any message
3. Move mouse away

**Expected Result:**
- Message background slightly darkens
- Effect smooth (not jarring)
- Returns to normal when mouse leaves

#### Test Case 3.3: Attachment Hover Effect
**Steps:**
1. Upload or view image attachment
2. Hover over image
3. Move away

**Expected Result:**
- Image scales up slightly (1.02x)
- Drop shadow increases
- Transition smooth
- Returns to normal state

---

## Debugging Guide

### Enable Debug Logging

All debug logs start with `[v0]`. Check browser console:

```javascript
// File upload events
[v0] File uploaded: {name, type, size, url}

// Message sending
[v0] Sending message: "text content"
[v0] Sending file: {file object}

// Component state
[v0] User data received: {...}
```

### Common Issues & Solutions

#### Issue 1: File Upload Modal Not Appearing

**Symptoms:**
- Click attachment button → Nothing happens
- No modal appears

**Diagnosis:**
```javascript
// Check 1: Portal div exists
console.log(document.getElementById('file-upload-modal'));
// Should NOT be null

// Check 2: Modal state
console.log(document.querySelector('[role="dialog"]'));
// Should show modal element when open

// Check 3: File upload handler
// Search for onFileUploadClick in ChatInput
// Should pass handler to ChatInputToolbar
```

**Solutions:**
1. Verify ChatLayout.jsx has portal div: `<div id="file-upload-modal" />`
2. Check ChatInput.jsx imports FileUploadModal
3. Verify state management (useState hooks)
4. Check for console errors

#### Issue 2: Images Showing Broken Icon

**Symptoms:**
- Messages with attachments show broken image icon
- No preview rendered
- File info visible but no content

**Diagnosis:**
```javascript
// Check 1: Message has attachments
const msg = messages[0]; // Get a message
console.log(msg.attachments);
// Should be array with objects

// Check 2: Attachment structure
console.log(msg.attachments[0]);
// Should have: name, type, size, url

// Check 3: AttachmentPreview component
// Check if it's being rendered in Message.jsx
// Should see: {message.attachments.length > 0 && ...}
```

**Solutions:**
1. Verify message data includes `attachments` array
2. Check attachment object has all required fields
3. Ensure Message.jsx includes AttachmentPreview import
4. Verify message rendering includes attachment section
5. Check image URL is valid (not data:image or broken path)

#### Issue 3: Modal Styling Not Applied

**Symptoms:**
- Modal appears but looks unstyled
- Colors/spacing incorrect
- Theme not applied

**Diagnosis:**
```javascript
// Check 1: Theme provider
console.log(useTheme()); // In component
// Should return theme object with colors

// Check 2: Emotion CSS applied
const element = document.querySelector('.file-upload-container');
console.log(window.getComputedStyle(element));
// Should show CSS properties

// Check 3: Theme colors
const theme = useTheme();
console.log(theme.colors);
// Should have: primary, secondary, border, etc.
```

**Solutions:**
1. Verify theme provider wraps all components
2. Check theme object has required colors
3. Verify Emotion CSS is properly imported
4. Check for CSS conflicts in global styles

#### Issue 4: File Size Not Formatting Correctly

**Symptoms:**
- Shows "1314900" instead of "1.31 MB"
- Format function not working

**Diagnosis:**
```javascript
// Check formatFileSize function
const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes, k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

// Test it
console.log(formatFileSize(1314900)); // Should show "1.31 MB"
```

**Solutions:**
1. Verify formatFileSize function exists in both components
2. Check file size is being passed correctly
3. Test with known file sizes

---

## Manual Testing Checklist

### Desktop Testing

- [ ] File upload modal opens
- [ ] File selection works
- [ ] Image preview shows
- [ ] File name can be edited
- [ ] Upload button works
- [ ] Modal closes after upload
- [ ] File appears in chat
- [ ] Message styling looks good
- [ ] Hover effects work
- [ ] Focus states visible
- [ ] Text can be typed normally
- [ ] Send button clicks properly

### Mobile Testing

- [ ] Touch works for buttons
- [ ] Modal responsive on small screens
- [ ] Image preview resizes properly
- [ ] Text input works on mobile
- [ ] All buttons reachable without scrolling
- [ ] Attachments display properly
- [ ] Videos play on mobile
- [ ] Audio plays on mobile

### Cross-Browser Testing

- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge

### Accessibility Testing

- [ ] Keyboard navigation works
- [ ] Tab order is logical
- [ ] Focus indicators visible
- [ ] Screen reader friendly
- [ ] Color contrast sufficient
- [ ] ARIA labels present

---

## Performance Testing

### Load Time
```javascript
// Measure modal open time
const start = performance.now();
setIsFileModalOpen(true);
// Log when modal renders
const end = performance.now();
console.log(`Modal rendered in ${end - start}ms`);
// Should be < 100ms
```

### Memory Usage
```javascript
// Check memory before upload
console.log(performance.memory);
// Upload file
// Check memory after
console.log(performance.memory);
// Should not increase significantly
```

### Render Performance
```javascript
// Use React DevTools Profiler
// Record interaction
// Check render times
// Should be < 16ms for smooth 60fps
```

---

## Console Testing

### Test File Upload Handler
```javascript
// In browser console, when modal is open:
const handler = (fileData) => {
  console.log("[v0] File handler test:", fileData);
};

// Manually call to test structure
handler({
  file: new File(["test"], "test.txt", {type: "text/plain"}),
  name: "test.txt",
  type: "text/plain",
  size: 4
});
```

### Test Attachment Rendering
```javascript
// Create mock message with attachment
const mockMsg = {
  _id: "test-123",
  msg: "Test message",
  attachments: [{
    name: "test.png",
    type: "image/png",
    size: 1024,
    url: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
  }],
  ts: new Date().toISOString(),
  u: { username: "test", name: "Test User", _id: "1" },
  md: []
};

console.log("[v0] Test message:", mockMsg);
```

---

## Unit Testing (Future)

### Test FileUploadModal
```javascript
describe('FileUploadModal', () => {
  it('should render modal when open', () => {
    // Test rendering
  });

  it('should preview images', () => {
    // Test preview generation
  });

  it('should format file sizes', () => {
    // Test formatFileSize function
  });

  it('should call onUpload handler', () => {
    // Test upload handler
  });
});
```

### Test AttachmentPreview
```javascript
describe('AttachmentPreview', () => {
  it('should render images', () => {
    // Test image rendering
  });

  it('should render videos with player', () => {
    // Test video element
  });

  it('should show download button for documents', () => {
    // Test document handling
  });

  it('should format file sizes', () => {
    // Test size formatting
  });
});
```

---

## Production Checklist

Before deploying to production:

- [ ] All test cases pass
- [ ] No console errors
- [ ] No console warnings (except expected)
- [ ] Performance acceptable
- [ ] Cross-browser compatibility verified
- [ ] Mobile responsiveness tested
- [ ] Accessibility standards met
- [ ] Documentation complete
- [ ] Debug logging disabled in production
- [ ] Error handling implemented
- [ ] File size limits enforced
- [ ] Security review completed

---

## Reporting Issues

When reporting issues, include:

1. **Browser & OS:**
   - Chrome 121 on Windows 11
   - Safari on iOS 17
   - etc.

2. **Steps to Reproduce:**
   - Click X
   - Select Y
   - See Z

3. **Expected Behavior:**
   - Should show ABC

4. **Actual Behavior:**
   - Shows XYZ instead

5. **Console Logs:**
   - Paste relevant [v0] logs

6. **Screenshots:**
   - If applicable, show issue

---

## Performance Optimization Tips

### If Modal is Slow
```javascript
// Use React.memo to prevent re-renders
export default React.memo(FileUploadModal);
```

### If Images Lag
```javascript
// Enable native lazy loading
<img loading="lazy" src={...} />
```

### If Styling is Slow
```javascript
// Ensure CSS properties don't trigger reflows
// Use transform and opacity for animations
```

---

## Summary

This guide provides comprehensive testing and debugging information. Use it to:
1. Verify implementation is working
2. Debug any issues that arise
3. Optimize performance
4. Ensure quality before production

For questions, check the console logs (they're helpful!) and refer back to the implementation files.
