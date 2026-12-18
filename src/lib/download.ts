export async function triggerSafeDownload(url: string, fallbackFilename: string): Promise<void> {
  try {
    const response = await fetch(url, {
      credentials: 'same-origin',
    });
    if (!response.ok) {
      throw new Error(`Download failed (${response.status})`);
    }
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = fallbackFilename || 'document.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
  } catch {
    // Fallback to direct anchor download if blob fetch fails
    const link = document.createElement('a');
    link.href = url;
    link.download = fallbackFilename || 'document.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
