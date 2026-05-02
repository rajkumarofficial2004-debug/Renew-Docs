import { differenceInDays, startOfDay } from 'date-fns';

export type DocumentStatus = 'Active' | 'Warning' | 'Expired';

export function useDocumentStatus(expiryDate: Date | string, alertBufferDays: number = 30) {
  const today = startOfDay(new Date());
  const expiry = startOfDay(new Date(expiryDate));
  
  const daysRemaining = differenceInDays(expiry, today);
  
  let status: DocumentStatus = 'Active';
  if (daysRemaining < 0) {
    status = 'Expired';
  } else if (daysRemaining <= alertBufferDays) {
    status = 'Warning';
  }

  return {
    daysRemaining,
    status,
    isExpired: status === 'Expired',
    isWarning: status === 'Warning',
    isActive: status === 'Active',
  };
}
