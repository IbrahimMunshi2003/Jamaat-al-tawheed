import "./ImageUploader.css";
import { useDropzone } from "react-dropzone";
import { FaCloudUploadAlt } from "react-icons/fa";

function ImageUploader({ onFiles }) {
  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      "image/*": [],
    },
    onDrop: (acceptedFiles) => {
      onFiles(acceptedFiles);
    },
  });

  return (
    <div {...getRootProps()} className="dropzone">
      <input {...getInputProps()} />

      <FaCloudUploadAlt className="upload-icon" />

      <h2>Drag & Drop Images</h2>

      <p>Click here or drop multiple images</p>
    </div>
  );
}

export default ImageUploader;