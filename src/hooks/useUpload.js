import { useState, useCallback } from 'react';
import { uploadDiagram, validateUpload, cancelUpload } from '../services/upload/uploadService';

/**
 * useUpload
 * Hook for managing the file upload process via API.
 */
const useUpload = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const executeUpload = useCallback(async (file) => {
    setError(null);

    const validationError = validateUpload(file);
    if (validationError) {
      setError(validationError);
      return null;
    }

    setIsUploading(true);
    try {
      const response = await uploadDiagram(file);
      setData(response);
      return response;
    } catch (err) {
      setError(err.message || 'An error occurred during upload.');
      return null;
    } finally {
      setIsUploading(false);
    }
  }, []);

  const handleCancel = useCallback(() => {
    cancelUpload();
    setIsUploading(false);
    setError(null);
  }, []);

  const reset = useCallback(() => {
    setIsUploading(false);
    setError(null);
    setData(null);
  }, []);

  return {
    isUploading,
    error,
    data,
    executeUpload,
    cancelUpload: handleCancel,
    reset,
  };
};

export default useUpload;
