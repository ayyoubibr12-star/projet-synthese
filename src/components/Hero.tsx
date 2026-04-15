import { Search, MapPin, Calendar, Users } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative pt-24 pb-12 md:pt-40 md:pb-24 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
        <h1 className="text-4xl md:text-7xl font-black text-gray-900 mb-6 leading-tight max-w-4xl mx-auto">
          احجز مكان إقامتك المثالي <span className="text-rose-600 underline underline-offset-8 decoration-rose-300">بكل سهولة</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto font-medium">
          اكتشف مجموعة من المنازل والفلل الفاخرة المتاحة للحجز الأسبوعي والشهري في أفضل المواقع.
        </p>

        <div className="bg-white shadow-2xl rounded-3xl md:rounded-full p-2 md:p-3 max-w-4xl mx-auto border border-gray-100 flex flex-col md:flex-row items-stretch md:items-center gap-2">
          <div className="flex-1 flex items-center px-6 py-3 border-b md:border-b-0 md:border-l border-gray-100 hover:bg-gray-50 rounded-2xl md:rounded-none transition-colors cursor-pointer group">
            <div className="flex flex-col items-start gap-0.5">
              <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                <MapPin size={14} className="text-rose-600" />
                الموقع
              </span>
              <span className="text-sm text-gray-500 font-medium truncate">إلى أين تريد الذهاب؟</span>
            </div>
          </div>

          <div className="flex-1 flex items-center px-6 py-3 border-b md:border-b-0 md:border-l border-gray-100 hover:bg-gray-50 rounded-2xl md:rounded-none transition-colors cursor-pointer group">
            <div className="flex flex-col items-start gap-0.5">
              <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                <Calendar size={14} className="text-rose-600" />
                التاريخ
              </span>
              <span className="text-sm text-gray-500 font-medium truncate">اختر موعد وصولك ومغادرتك</span>
            </div>
          </div>

          <div className="flex-1 flex items-center px-6 py-3 hover:bg-gray-50 rounded-2xl md:rounded-none transition-colors cursor-pointer group">
            <div className="flex flex-col items-start gap-0.5">
              <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                <Users size={14} className="text-rose-600" />
                الضيوف
              </span>
              <span className="text-sm text-gray-500 font-medium truncate">كم عدد الأشخاص؟</span>
            </div>
          </div>

          <button className="bg-rose-600 hover:bg-rose-700 text-white p-4 md:p-5 rounded-2xl md:rounded-full flex items-center justify-center gap-2 transition-all shadow-lg shadow-rose-200 active:scale-95">
            <Search size={24} />
            <span className="md:hidden font-bold">بحث</span>
          </button>
        </div>
      </div>

      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-rose-100 rounded-full blur-[100px] opacity-40 -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-rose-200 rounded-full blur-[100px] opacity-40 -z-10" />
    </div>
  );
};

export default Hero;
