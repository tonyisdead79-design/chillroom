import React, { useState, useRef } from 'react';
import { addCoins } from '../utils/coinUtils';

// Image files from Images folder
const defaultImageOptions = [
  { id: 'img1', name: '1', file: '/1.jpg' },
  { id: 'img2', name: '2', file: '/2.jpg' },
  { id: 'img3', name: '3', file: '/3.jpg' },
  { id: 'img4', name: '4', file: '/4.jpg' },
  { id: 'img5', name: '5', file: '/5..jpg' },
  { id: 'img6', name: '6', file: '/6.jpg' },
  { id: 'img7', name: 'Tải xuống', file: '/tải xuống.jpg' },
  { id: 'img8', name: 'Space', file: '/z7582027879754_13af7d89a4a5dd9c527c1b4df5b14c5b.jpg' },
  { id: 'upload', name: 'Choose Your Image', file: '' }
];

export default function ImageSelector({ onImageSelected }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageOptions, setImageOptions] = useState(defaultImageOptions);
  const [uploadedImage, setUploadedImage] = useState(null);
  const fileInputRef = useRef(null);

  const handleSelect = (imageId) => {
    setSelectedImage(imageId);
    addCoins(2);
  };

  const handleRandom = () => {
    const validOptions = imageOptions.filter((img) => img.id !== 'upload');
    const random = validOptions[Math.floor(Math.random() * validOptions.length)];
    if (random) {
      setSelectedImage(random.id);
      addCoins(2);
    }
  };

  const handleStartLearning = () => {
    if (!selectedImage) return;
    const selectedImageObj = imageOptions.find((img) => img.id === selectedImage);
    if (!selectedImageObj || selectedImageObj.id === 'upload') return;

    onImageSelected(selectedImageObj);
  };

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imgDataUrl = event.target.result;
        const newImg = { id: 'uploaded', name: 'Ảnh cá nhân', file: imgDataUrl };
        setUploadedImage(newImg);
        // Đưa ảnh upload lên đầu danh sách
        setImageOptions([newImg, ...defaultImageOptions]);
        setSelectedImage('uploaded');
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-start sm:items-center justify-center z-50 overflow-y-auto touch-pan-y py-10"
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
      <div className="bg-white rounded-3xl p-12 shadow-2xl max-w-4xl w-full mx-4 max-h-[calc(100vh-6rem)] overflow-y-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            🖼️ Chọn hình ảnh
          </h2>
          <p className="text-gray-600 text-lg">
            Hãy chọn 1 hình ảnh bạn thích, hoặc bấm random bên trái
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleUpload}
          className="hidden"
        />

        <div className="mb-6 flex items-center gap-4">
          <span className="text-sm font-bold text-gray-700">📸 Tải ảnh cá nhân:</span>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Choose File
          </button>
          {uploadedImage && (
            <span className="text-green-600 font-bold">Đã chọn ảnh cá nhân!</span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {imageOptions.map((image) => {
            const isUploadCard = image.id === 'upload';
            return (
              <button
                key={image.id}
                onClick={() => {
                  if (isUploadCard) {
                    fileInputRef.current?.click();
                    setSelectedImage('upload');
                  } else {
                    handleSelect(image.id);
                  }
                }}
                className={`relative rounded-xl overflow-hidden transition-all duration-300 transform hover:scale-105 ${
                  selectedImage === image.id
                    ? 'ring-4 ring-blue-600 scale-105'
                    : 'ring-2 ring-gray-200 hover:ring-blue-400'
                }`}
              >
                {isUploadCard ? (
                  <div className="flex h-32 items-center justify-center bg-gray-100 text-center text-sm font-bold text-gray-600">
                    Choose Your Image
                  </div>
                ) : (
                  <img
                    src={image.file}
                    alt={image.name}
                    className="w-full h-32 object-cover"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23ddd" width="100" height="100"/%3E%3Ctext x="50" y="50" text-anchor="middle" dy=".3em" fill="%23999" font-size="14" font-family="Arial"%3EChoose Your Image%3C/text%3E%3C/svg%3E';
                    }}
                  />
                )}
                {selectedImage === image.id && !isUploadCard && (
                  <div className="absolute inset-0 bg-blue-600 bg-opacity-40 flex items-center justify-center">
                    <div className="text-white text-3xl">✓</div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={handleRandom}
            className="text-sm text-gray-600 hover:text-gray-800"
          >
            🎲 Random
          </button>

          <button
            onClick={handleStartLearning}
            disabled={!selectedImage || selectedImage === 'upload'}
            className={`px-8 py-3 rounded-lg font-bold text-lg transition-all transform hover:scale-105 ${
              selectedImage && selectedImage !== 'upload'
                ? 'bg-gradient-to-r from-green-600 to-blue-600 text-white hover:shadow-lg active:scale-95'
                : 'bg-gray-300 text-gray-600 cursor-not-allowed'
            }`}
          >
            🎓 Bắt đầu học
          </button>
        </div>
      </div>
    </div>
  );
}
