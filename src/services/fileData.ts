
interface FileItem {
    id: string;
    name: string;
    link: string;
}

export const defaultIntensiveCareFiles: FileItem[] = [
    { id: 'def_ic_1', name: 'محاضرة 1: مقدمة في العناية المركزة', link: 'https://www.dropbox.com/scl/fi/abc/lecture1.pdf?rlkey=xyz&dl=1' },
    { id: 'def_ic_2', name: 'ملخص الأدوية المستخدمة في الطوارئ', link: 'https://www.dropbox.com/scl/fi/def/meds_summary.pdf?rlkey=xyz&dl=1' },
    { id: 'def_ic_3', name: 'دليل أجهزة التنفس الصناعي', link: 'https://www.dropbox.com/scl/fi/ghi/ventilators.pdf?rlkey=xyz&dl=1' },
];

export const defaultAnesthesiaFiles: FileItem[] = [
    { id: 'def_an_1', name: 'محاضرة 1: مبادئ التخدير العام', link: 'https://www.dropbox.com/scl/fi/jkl/anesthesia_basics.pdf?rlkey=xyz&dl=1' },
    { id: 'def_an_2', name: 'أنواع التخدير الموضعي وتطبيقاتها', link: 'https://www.dropbox.com/scl/fi/mno/local_anesthesia.pdf?rlkey=xyz&dl=1' },
];

export const defaultRegularFiles: FileItem[] = [
    { id: 'def_reg_1', name: 'جدول المحاضرات للفصل الدراسي الحالي', link: 'https://www.dropbox.com/scl/fi/pqr/schedule.pdf?rlkey=xyz&dl=1' },
];
