import { Mail, MapPin, Phone, X } from "lucide-react";



export default function Modal({ isOpen, onClose, data }) {
    if (!isOpen || !data) return null;


    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" dir="rtl">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            >
            </div>


            <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all scale-100">
                <div className="bg-linear-to-r from-blue-600 to-blue-500 p-6 text-white">
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 className="text-2xl font-bold">{data.name}</h2>
                            <p className="text-blue-100 mt-1">کد پروموتر: {data.promoCode}</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>


                <div className="p-6 space-y-6">
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                            <MapPin size={18} className="text-blue-500" />
                            <span>{data.city}،{data.province}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                            <Phone size={18} className="text-green-500" />
                            <span>۰۹۱۲۳۴۵۶۷۸۹</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                            <Mail size={18} className="text-yellow-500" />
                            <span>{data.name.replace(' ', '.')}@example.com</span>
                        </div>
                    </div>

                    <hr className="border-gray-200 dark:border-gray-700" />

                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">آمار ثبت‌نام</h3>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl text-center">
                                <p className="text-sm text-blue-600 dark:text-blue-400 mb-1">کب</p>
                                <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">{data.stats.cab}</p>
                            </div>
                            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl text-center">
                                <p className="text-sm text-green-600 dark:text-green-400 mb-1">موتور</p>
                                <p className="text-2xl font-bold text-green-700 dark:text-green-300">{data.stats.motor}</p>
                            </div>
                            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-xl text-center">
                                <p className="text-sm text-yellow-600 dark:text-yellow-400 mb-1">وانت</p>
                                <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-300">{data.stats.van}</p>
                            </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
                            <span className="text-gray-500 dark:text-gray-400">مجموع کل:</span>
                            <span className="text-xl font-bold text-gray-900 dark:text-white">
                                {data.stats.cab + data.stats.motor + data.stats.van}
                            </span>
                        </div>
                    </div>
                </div>


                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                    >
                        بستن
                    </button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        ویرایش اطلاعات
                    </button>
                </div>
            </div>
        </div>
    );
}