import { useState, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { Search, Filter, TrendingUp, Users, Truck, Bike, Car, Calendar } from 'lucide-react';
import Sidebar from './Sidebar';
import DataTable from './DataTable';
import Modal from './Modal';
import { promotersData } from '../data/promoters';
import { format, subDays, isWithinInterval } from 'date-fns';
import { faIR } from 'date-fns/locale';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedProvince, setSelectedProvince] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPromoter, setSelectedPromoter] = useState(null);
  
  // تنظیمات بازه زمانی (پیش‌فرض: ۳۰ روز گذشته)
  const [dateRange, setDateRange] = useState({
    start: subDays(new Date(), 30),
    end: new Date()
  });

  // محاسبه شهرها (همان قبلی)
  const cities = useMemo(() => {
    if (selectedProvince === 'all') return ['all', ...new Set(promotersData.map(p => p.city))];
    return ['all', ...new Set(promotersData.filter(p => p.province === selectedProvince).map(p => p.city))];
  }, [selectedProvince]);

  // فیلتر کردن داده‌ها بر اساس استان، شهر، جستجو و **تاریخ**
  const filteredData = useMemo(() => {
    return promotersData.map(promoter => {
      // فیلتر کردن ثبت‌نام‌های این بازاریاب بر اساس تاریخ
      const filteredRegistrations = promoter.registrations.filter(reg => 
        isWithinInterval(reg.date, { start: dateRange.start, end: dateRange.end })
      );

      // محاسبه آمار جدید بر اساس ثبت‌نام‌های فیلتر شده
      const stats = {
        cab: filteredRegistrations.filter(r => r.type === 'cab').length,
        motor: filteredRegistrations.filter(r => r.type === 'motor').length,
        van: filteredRegistrations.filter(r => r.type === 'van').length
      };

      return {
        ...promoter,
        stats: stats,

      };
    }).filter(p => {
      // فیلترهای دیگر
      const matchProvince = selectedProvince === 'all' || p.province === selectedProvince;
      const matchCity = selectedCity === 'all' || p.city === selectedCity;
      const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.promoCode.includes(searchTerm);
      return matchProvince && matchCity && matchSearch;
    });
  }, [selectedProvince, selectedCity, searchTerm, dateRange]);

  // محاسبه آمار کلی برای نمودارها
  const totalStats = useMemo(() => {
    return filteredData.reduce((acc, curr) => {
      acc.cab += curr.stats.cab;
      acc.motor += curr.stats.motor;
      acc.van += curr.stats.van;
      return acc;
    }, { cab: 0, motor: 0, van: 0 });
  }, [filteredData]);

  // داده‌های نمودار میله‌ای
  const barChartData = [
    { name: 'کب', count: totalStats.cab },
    { name: 'موتور', count: totalStats.motor },
    { name: 'وانت', count: totalStats.van },
  ];

  // داده‌های نمودار دایره‌ای
  const pieChartData = [
    { name: 'کب', value: totalStats.cab },
    { name: 'موتور', value: totalStats.motor },
    { name: 'وانت', value: totalStats.van },
  ];

  // ستون‌های جدول (همان قبلی)
  const columns = [
    { header: 'کد پروموتر', accessor: 'promoCode' },
    { header: 'نام بازاریاب', accessor: 'name' },
    { header: 'استان', accessor: 'province' },
    { header: 'شهر', accessor: 'city' },
    { header: 'ثبت‌نام کب', render: (row) => <span className="font-bold text-blue-600">{row.stats.cab}</span> },
    { header: 'ثبت‌نام موتور', render: (row) => <span className="font-bold text-green-600">{row.stats.motor}</span> },
    { header: 'ثبت‌نام وانت', render: (row) => <span className="font-bold text-yellow-600">{row.stats.van}</span> },
    {
      header: 'مجموع',
      render: (row) => (
        <span className="font-bold text-gray-800 dark:text-white">
          {row.stats.cab + row.stats.motor + row.stats.van}
        </span>
      )
    }
  ];

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={() => alert('خروج از سیستم')} 
      />

      <main className="flex-1 overflow-y-auto p-6">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">داشبورد مدیریت بازاریاب های اسنپ</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              عملکرد پروموترها در بازه {format(dateRange.start, 'd MMMM', { locale: faIR })} تا {format(dateRange.end, 'd MMMM', { locale: faIR })}
            </p>
          </div>
          <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-sm">
            <Users size={20} className="text-blue-500" />
            <span className="font-medium">{filteredData.length} بازاریاب فعال</span>
          </div>
        </header>

        {/* بخش فیلترها */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm mb-6 flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
            <Filter size={18} />
            <span className="font-medium">فیلترها:</span>
          </div>
          
          <select 
            value={selectedProvince} 
            onChange={(e) => {
              setSelectedProvince(e.target.value);
              setSelectedCity('all');
            }}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="all">همه استان‌ها</option>
            <option value="مازندران">مازندران</option>
            <option value="گیلان">گیلان</option>
          </select>

          <select 
            value={selectedCity} 
            onChange={(e) => setSelectedCity(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="all">همه شهرها</option>
            {cities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>

          {/* فیلتر تاریخ */}
          <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-700 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600">
            <Calendar size={18} className="text-blue-500" />
            <input
              type="date"
              value={format(dateRange.start, 'yyyy-MM-dd')}
              onChange={(e) => setDateRange(prev => ({ ...prev, start: new Date(e.target.value) }))}
              className="bg-transparent border-none outline-none text-sm text-gray-700 dark:text-gray-200"
            />
            <span className="text-gray-400">تا</span>
            <input
              type="date"
              value={format(dateRange.end, 'yyyy-MM-dd')}
              onChange={(e) => setDateRange(prev => ({ ...prev, end: new Date(e.target.value) }))}
              className="bg-transparent border-none outline-none text-sm text-gray-700 dark:text-gray-200"
            />
          </div>

          <div className="relative flex-1 min-w-50">
            <Search className="absolute right-3 top-2.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="جستجو نام یا کد پروموتر..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-4 pr-10 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>

        {/* کارت‌های آمار سریع */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border-r-4 border-blue-500">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">ثبت‌نام کب</p>
                <h3 className="text-2xl font-bold mt-1">{totalStats.cab}</h3>
              </div>
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Car size={24} className="text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border-r-4 border-green-500">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">ثبت‌نام موتور</p>
                <h3 className="text-2xl font-bold mt-1">{totalStats.motor}</h3>
              </div>
              <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <Bike size={24} className="text-green-600 dark:text-green-400" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border-r-4 border-yellow-500">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">ثبت‌نام وانت</p>
                <h3 className="text-2xl font-bold mt-1">{totalStats.van}</h3>
              </div>
              <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                <Truck size={24} className="text-yellow-600 dark:text-yellow-400" />
              </div>
            </div>
          </div>
        </div>

        {/* بخش نمودارها */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <TrendingUp size={20} className="text-blue-500" />
              مقایسه تعداد ثبت‌نام بر اساس سرویس
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  />
                  <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <TrendingUp size={20} className="text-green-500" />
              توزیع درصدی سرویس‌ها
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <DataTable 
          data={filteredData} 
          columns={columns}
          title="لیست بازاریابان و عملکرد"
          onRowClick={(row) => setSelectedPromoter(row)}
        />

        <Modal 
          isOpen={!!selectedPromoter} 
          onClose={() => setSelectedPromoter(null)} 
          data={selectedPromoter} 
        />
      </main>
    </div>
  );
}
