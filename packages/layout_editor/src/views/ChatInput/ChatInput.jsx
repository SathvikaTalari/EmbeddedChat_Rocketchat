import React, { useRef, useState } from "react";
import { css } from "@emotion/react";
import { Box, Input, ActionButton, useTheme } from "@embeddedchat/ui-elements";
import { getChatInputStyles } from "./ChatInput.styles";
import ChatInputToolbar from "./ChatInputToolbar";
import FileUploadModal from "../../components/FileUploadModal/FileUploadModal";

const ChatInput = () => {
  const styles = getChatInputStyles(useTheme());
  const [isFileModalOpen, setIsFileModalOpen] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);

  const inputRef = useRef(null);
  const messageRef = useRef(null);
  const chatInputContainer = useRef(null);

  const handleBlur = () => {
    if (chatInputContainer.current) {
      chatInputContainer.current.classList.remove("focused");
    }
  };

  const handleFocus = () => {
    if (chatInputContainer.current) {
      chatInputContainer.current.classList.add("focused");
    }
  };

  const handleSendMessage = () => {
    const message = messageRef.current?.value;
    if (message?.trim()) {
      console.log("[v0] Sending message:", message);
      if (messageRef.current) {
        messageRef.current.value = "";
      }
    } else if (uploadedFile) {
      console.log("[v0] Sending file:", uploadedFile);
      setUploadedFile(null);
    }
  };

  const handleFileUpload = (fileData) => {
    console.log("[v0] File uploaded:", fileData);
    setUploadedFile({
      ...fileData,
      url: URL.createObjectURL(fileData.file),
      timestamp: new Date().toISOString(),
    });
    setIsFileModalOpen(false);
  };

  return (
    <Box
      className="ec-chat-input"
      css={styles.inputWithFormattingBox}
      ref={chatInputContainer}
    >
      <Box ref={chatInputContainer}>
        <Box css={styles.inputBox}>
          <Input
            textArea
            rows={1}
            placeholder="Message"
            css={styles.textInput}
            onBlur={handleBlur}
            onFocus={handleFocus}
            ref={messageRef}
          />
          <input type="file" hidden ref={inputRef} />
          <Box
            css={css`
              padding: 0.25rem;
            `}
          >
            <ActionButton
              ghost
              size="large"
              onClick={handleSendMessage}
              type="primary"
              icon="send"
            />
          </Box>
        </Box>
        <ChatInputToolbar 
          messageRef={messageRef} 
          inputRef={inputRef}
          onFileUploadClick={() => setIsFileModalOpen(true)}
          uploadedFile={uploadedFile}
        />
      </Box>

      <FileUploadModal
        isOpen={isFileModalOpen}
        onClose={() => setIsFileModalOpen(false)}
        onUpload={handleFileUpload}
      />
    </Box>
  );
};

export default ChatInput;
