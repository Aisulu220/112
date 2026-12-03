import { usePersistentState } from './usePersistentState';
import { Appointment } from '../types/appointment';

const INITIAL_APPOINTMENTS: Appointment[] = [
  { id: 1, doctor: 'Dr. Olivia Turner, M.D.', specialty: 'Dermato-Endocrinology', date: 'Sunday, 12 June', time: '10:00 AM', status: 'Upcoming', initials: 'OT' },
  { id: 2, doctor: 'Dr. Alexander Bennett, Ph.D.', specialty: 'Dermato-Endocrinology', date: 'Monday, 13 June', time: '02:30 PM', status: 'Upcoming', initials: 'AB' },
  { id: 3, doctor: 'Dr. Sophia Martinez, Ph.D.', specialty: 'Cosmetic Bioengineering', date: 'Wednesday, 15 June', time: '11:00 AM', status: 'Upcoming', initials: 'SM' },
  { id: 4, doctor: 'Dr. Olivia Turner, M.D.', specialty: 'Dermato-Endocrinology', date: '10 June', time: '10:00 AM', status: 'Complete', initials: 'OT' },
  { id: 5, doctor: 'Dr. Alexander Bennett, Ph.D.', specialty: 'Dermato-Endocrinology', date: '8 June', time: '02:30 PM', status: 'Complete', initials: 'AB' },
  { id: 6, doctor: 'Dr. Sophia Martinez, Ph.D.', specialty: 'Cosmetic Bioengineering', date: '5 June', time: '11:00 AM', status: 'Complete', initials: 'SM' },
  { id: 7, doctor: 'Dr. Michael Brooks, M.D.', specialty: 'Dermato-Endocrinology', date: '2 June', time: '09:00 AM', status: 'Complete', initials: 'MB' },
  { id: 8, doctor: 'Dr. Olivia Turner, M.D.', specialty: 'Dermato-Endocrinology', date: '1 June', time: '10:00 AM', status: 'Cancelled', initials: 'OT' },
  { id: 9, doctor: 'Dr. Alexander Bennett, Ph.D.', specialty: 'Dermato-Endocrinology', date: '3 June', time: '02:30 PM', status: 'Cancelled', initials: 'AB' },
  { id: 10, doctor: 'Dr. Sophia Martinez, Ph.D.', specialty: 'Cosmetic Bioengineering', date: '4 June', time: '11:00 AM', status: 'Cancelled', initials: 'SM' },
  { id: 11, doctor: 'Dr. Michael Brooks, M.D.', specialty: 'Dermato-Endocrinology', date: '6 June', time: '09:00 AM', status: 'Cancelled', initials: 'MB' },
];

export function useAppointments() {
  return usePersistentState<Appointment[]>('appointments', INITIAL_APPOINTMENTS);
}
