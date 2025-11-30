import { playClick } from '../services/audio';

interface ShareData {
  title?: string;
  text?: string;
  url?: string;
  files?: File[];
}

const dataUrlToFile = (dataUrl: string, filename: string): File => {
  const arr = dataUrl.split(',');
  const mimeMatch = arr[0].match(/:(.*?);/);
  const mime = mimeMatch?.[1] || 'image/png';
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new File([u8arr], filename, { type: mime });
};

export const useSharing = () => {
  const getShareData = (generatedImage: string | null, shareMessage: string): ShareData | null => {
    if (!generatedImage) return null;

    const file = dataUrlToFile(generatedImage, 'meowacc.png');
    return {
      title: '#MEOWACC',
      text: shareMessage,
      files: [file],
    };
  };

  const handleDownload = (generatedImage: string | null) => {
    if (generatedImage) {
      playClick();
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `meowacc-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleTwitterShare = (shareMessage: string, twitterAttach: string) => {
    playClick();
    const text = encodeURIComponent(shareMessage + twitterAttach);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
  };

  const handleShare = async (generatedImage: string | null, t: any) => {
    playClick();
    if (!generatedImage) {
      alert(t.noImageError);
      return;
    }

    try {
      if (!navigator.share) {
        alert(t.systemShareError);
        return;
      }

      const shareData = getShareData(generatedImage, t.shareMessage);
      if (!shareData) return;

      if (navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        await navigator.share({
          title: '#MEOWACC',
          text: t.shareMessage,
          url: window.location.href,
        });
      }
    } catch (e) {
      if (e instanceof Error && (e.name === 'AbortError' || e.name === 'NotAllowedError')) {
        return;
      }
      console.error('Share failed', e);
      alert(t.shareFailError);
    }
  };

  const handleInstaShare = async (generatedImage: string | null, t: any) => {
    playClick();
    if (!generatedImage) {
      alert(t.noImageError);
      return;
    }

    if (!navigator.share || !navigator.canShare) {
      alert(t.instaDesktopError);
      return;
    }

    try {
      const shareData = getShareData(generatedImage, t.shareMessage);
      if (shareData && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        alert(t.instaDesktopError);
      }
    } catch (e) {
      if (e instanceof Error && e.name === 'AbortError') return;
      alert(t.instaDesktopError);
    }
  };

  return {
    handleDownload,
    handleTwitterShare,
    handleShare,
    handleInstaShare,
  };
};

