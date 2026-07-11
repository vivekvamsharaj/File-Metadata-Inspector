document.getElementById('fileInput').addEventListener('change', handleFile);

function handleFile(event) {
  const file = event.target.files[0];
  if (!file) return;

  const metadataDiv = document.getElementById('metadata');
  metadataDiv.innerHTML = `<h3>File Metadata</h3>`;
  
  // Basic File API info
  metadataDiv.innerHTML += `
    <p><strong>Name:</strong> ${file.name}</p>
    <p><strong>Size:</strong> ${(file.size / 1024).toFixed(2)} KB</p>
    <p><strong>Type:</strong> ${file.type}</p>
    <p><strong>Last Modified:</strong> ${new Date(file.lastModified).toLocaleString()}</p>
  `;

  // If image, show dimensions + EXIF
  if (file.type.startsWith('image/')) {
    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () => {
      metadataDiv.innerHTML += `
        <p><strong>Dimensions:</strong> ${img.width} x ${img.height}</p>
      `;
    };

    EXIF.getData(file, function() {
      const make = EXIF.getTag(this, "Make");
      const model = EXIF.getTag(this, "Model");
      const date = EXIF.getTag(this, "DateTime");
      const lat = EXIF.getTag(this, "GPSLatitude");
      const lon = EXIF.getTag(this, "GPSLongitude");

      metadataDiv.innerHTML += `<h4>EXIF Data</h4>`;
      if (make || model) metadataDiv.innerHTML += `<p><strong>Camera:</strong> ${make || ''} ${model || ''}</p>`;
      if (date) metadataDiv.innerHTML += `<p><strong>Date Taken:</strong> ${date}</p>`;
      if (lat && lon) metadataDiv.innerHTML += `<p><strong>GPS:</strong> ${lat}, ${lon}</p>`;
    });
  }

  // If PDF, just show file info (dimensions not available)
  if (file.type === "application/pdf") {
    metadataDiv.innerHTML += `<p><em>PDF detected — dimensions not applicable.</em></p>`;
  }
}
