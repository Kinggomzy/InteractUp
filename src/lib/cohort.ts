export const RATE_PER_STUDENT_DAY = 3000;
export const estimateCohort = (students: number, days: number) => students * days * RATE_PER_STUDENT_DAY;
export const formatRupees = (v: number) => '₹' + v.toLocaleString('en-IN');
