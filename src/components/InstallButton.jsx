import { useSyncExternalStore } from 'react';
import { Download } from 'lucide-react';

// المتصفح قد يطلق الحدث قبل ظهور الزر، لذلك نلتقطه فور تحميل الملف
let deferredPrompt = null;
const listeners = new Set();

const setPrompt = (event) => {
  deferredPrompt = event;
  listeners.forEach((notify) => notify());
};

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  setPrompt(event);
});
window.addEventListener('appinstalled', () => setPrompt(null));

const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

export default function InstallButton() {
  const prompt = useSyncExternalStore(subscribe, () => deferredPrompt);

  // لا يظهر الزر إلا إذا كان التثبيت متاحاً فعلاً
  if (!prompt) return null;

  const handleClick = async () => {
    setPrompt(null); // لا يمكن استخدام الحدث أكثر من مرة
    await prompt.prompt();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="fixed bottom-4 left-4 z-50 flex cursor-pointer items-center gap-2 rounded-full bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg hover:bg-brand-600"
    >
      <Download className="h-4 w-4" />
      تحميل التطبيق
    </button>
  );
}