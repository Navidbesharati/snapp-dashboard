import { subDays, format } from 'date-fns'; 
import { faIR } from 'date-fns/locale'; 

// تابع کمکی برای تولید داده‌های تصادفی در ۳۰ روز گذشته
const generateRandomDates = (count, startDate) => {
    const dates = [];
    for (let i = 0; i < count; i++) {
        const randomDaysAgo = Math.floor(Math.random() * 30);
        dates.push(subDays(startDate, randomDaysAgo));
    }
    return dates;
};

const today = new Date();

export const promotersData = [
    {
        id: 1,
        promoCode: '10001',
        name: 'علی رضایی',
        province: 'مازندران',
        city: 'ساری',
        // لیست تاریخ‌های ثبت‌نام
        registrations: [
            ...generateRandomDates(12, today), 
            ...generateRandomDates(45, today),
            ...generateRandomDates(8, today),  
        ].map(date => ({ date, type: 'cab' })) 
    },
  
    {
        id: 2,
        promoCode: '10002',
        name: 'سارا محمدی',
        province: 'مازندران',
        city: 'بابل',
        registrations: [
            ...generateRandomDates(20, today).map(d => ({ date: d, type: 'cab' })),
            ...generateRandomDates(30, today).map(d => ({ date: d, type: 'motor' })),
            ...generateRandomDates(15, today).map(d => ({ date: d, type: 'van' })),
        ]
    },
  
    {
        id: 3,
        promoCode: '10003',
        name: 'رضا کریمی',
        province: 'مازندران',
        city: 'قائم‌شهر',
        registrations: [
            ...generateRandomDates(5, today).map(d => ({ date: d, type: 'cab' })),
            ...generateRandomDates(60, today).map(d => ({ date: d, type: 'motor' })),
            ...generateRandomDates(2, today).map(d => ({ date: d, type: 'van' })),
        ]
    },
    {
        id: 4,
        promoCode: '10004',
        name: 'مریم حسینی',
        province: 'مازندران',
        city: 'آمل',
        registrations: [
            ...generateRandomDates(15, today).map(d => ({ date: d, type: 'cab' })),
            ...generateRandomDates(25, today).map(d => ({ date: d, type: 'motor' })),
            ...generateRandomDates(10, today).map(d => ({ date: d, type: 'van' })),
        ]
    },
    {
        id: 5,
        promoCode: '20001',
        name: 'امیر نوری',
        province: 'گیلان',
        city: 'رشت',
        registrations: [
            ...generateRandomDates(30, today).map(d => ({ date: d, type: 'cab' })),
            ...generateRandomDates(50, today).map(d => ({ date: d, type: 'motor' })),
            ...generateRandomDates(20, today).map(d => ({ date: d, type: 'van' })),
        ]
    },
    {
        id: 6,
        promoCode: '20002',
        name: 'زهرا احمدی',
        province: 'گیلان',
        city: 'لاهیجان',
        registrations: [
            ...generateRandomDates(10, today).map(d => ({ date: d, type: 'cab' })),
            ...generateRandomDates(40, today).map(d => ({ date: d, type: 'motor' })),
            ...generateRandomDates(5, today).map(d => ({ date: d, type: 'van' })),
        ]
    },
    {
        id: 7,
        promoCode: '20003',
        name: 'محمد صادقی',
        province: 'گیلان',
        city: 'انزلی',
        registrations: [
            ...generateRandomDates(25, today).map(d => ({ date: d, type: 'cab' })),
            ...generateRandomDates(35, today).map(d => ({ date: d, type: 'motor' })),
            ...generateRandomDates(12, today).map(d => ({ date: d, type: 'van' })),
        ]
    },
    {
        id: 8,
        promoCode: '20004',
        name: 'محمد گلستانی',
        province: 'گیلان',
        city: 'انزلی',
        registrations: [
            ...generateRandomDates(20, today).map(d => ({ date: d, type: 'cab' })),
            ...generateRandomDates(32, today).map(d => ({ date: d, type: 'motor' })),
            ...generateRandomDates(7, today).map(d => ({ date: d, type: 'van' })),
        ]
    },
    {
        id: 9,
        promoCode: '20005',
        name: 'نوید حقیقی',
        province: 'گیلان',
        city: 'رشت',
        registrations: [
            ...generateRandomDates(15, today).map(d => ({ date: d, type: 'cab' })),
            ...generateRandomDates(20, today).map(d => ({ date: d, type: 'motor' })),
            ...generateRandomDates(4, today).map(d => ({ date: d, type: 'van' })),
        ]
    },
    {
        id: 10,
        promoCode: '20006',
        name: 'رضا نصیری',
        province: 'گیلان',
        city: 'رشت',
        registrations: [
            ...generateRandomDates(18, today).map(d => ({ date: d, type: 'cab' })),
            ...generateRandomDates(17, today).map(d => ({ date: d, type: 'motor' })),
            ...generateRandomDates(2, today).map(d => ({ date: d, type: 'van' })),
        ]
    },
    {
        id: 11,
        promoCode: '20007',
        name: 'افشین یعقوبی',
        province: 'گیلان',
        city: 'لاهیجان',
        registrations: [
            ...generateRandomDates(14, today).map(d => ({ date: d, type: 'cab' })),
            ...generateRandomDates(12, today).map(d => ({ date: d, type: 'motor' })),
            ...generateRandomDates(8, today).map(d => ({ date: d, type: 'van' })),
        ]
    },
    {
        id: 12,
        promoCode: '10005',
        name: 'مائده فریفته',
        province: 'مازندران',
        city: 'ساری',
        registrations: [
            ...generateRandomDates(8, today).map(d => ({ date: d, type: 'cab' })),
            ...generateRandomDates(10, today).map(d => ({ date: d, type: 'motor' })),
            ...generateRandomDates(25, today).map(d => ({ date: d, type: 'van' })),
        ]
    },
    {
        id: 13,
        promoCode: '10006',
        name: 'حسین بهلولی',
        province: 'مازندران',
        city: 'ساری',
        registrations: [
            ...generateRandomDates(27, today).map(d => ({ date: d, type: 'cab' })),
            ...generateRandomDates(23, today).map(d => ({ date: d, type: 'motor' })),
            ...generateRandomDates(17, today).map(d => ({ date: d, type: 'van' })),
        ]
    },
    {
        id: 14,
        promoCode: '10007',
        name: 'علی وکیلی',
        province: 'مازندران',
        city: 'بابل',
        registrations: [
            ...generateRandomDates(19, today).map(d => ({ date: d, type: 'cab' })),
            ...generateRandomDates(14, today).map(d => ({ date: d, type: 'motor' })),
            ...generateRandomDates(2, today).map(d => ({ date: d, type: 'van' })),
        ]
    },
       {
        id: 15,
        promoCode: '10008',
        name: 'مهدی بینائی',
        province: 'مازندران',
        city: 'قائم شهر',
        registrations: [
            ...generateRandomDates(11, today).map(d => ({ date: d, type: 'cab' })),
            ...generateRandomDates(19, today).map(d => ({ date: d, type: 'motor' })),
            ...generateRandomDates(8, today).map(d => ({ date: d, type: 'van' })),
        ]
    },
          {
        id: 16,
        promoCode: '10009',
        name: 'کامیار حسینی',
        province: 'مازندران',
        city: 'آمل',
        registrations: [
            ...generateRandomDates(26, today).map(d => ({ date: d, type: 'cab' })),
            ...generateRandomDates(17, today).map(d => ({ date: d, type: 'motor' })),
            ...generateRandomDates(11, today).map(d => ({ date: d, type: 'van' })),
        ]
    },

];
