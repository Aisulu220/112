import React from 'react';
import { LanguageProvider } from './src/context/LanguageContext';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// AUTH
import SplashScreen from './src/screens/auth/SplashScreen';
import WelcomeScreen from './src/screens/auth/WelcomeScreen';
import LoginScreen from './src/screens/auth/LoginScreen';
import HelloScreen from './src/screens/auth/HelloScreen';
import SignUpScreen from './src/screens/auth/SignUpScreen';
import PasswordScreen from './src/screens/auth/PasswordScreen';
import ForgotPasswordScreen from './src/screens/auth/ForgotPasswordScreen';
import DeleteAccountScreen from './src/screens/auth/DeleteAccountScreen';

// MAIN
import HomeScreen from './src/screens/home/HomeScreen';
import DoctorsScreen from './src/screens/doctors/DoctorsScreen';
import DoctorInfoScreen from './src/screens/doctors/DoctorInfoScreen';
import FavoriteDoctorsScreen from './src/screens/doctors/FavoriteDoctorsScreen';
import FavoriteServicesScreen from './src/screens/doctors/FavoriteServicesScreen';
import MaleDoctorsScreen from './src/screens/doctors/MaleDoctorsScreen';
import FemaleDoctorsScreen from './src/screens/doctors/FemaleDoctorsScreen';

// APPOINTMENTS
import ScheduleScreen from './src/screens/appointments/ScheduleScreen';
import AllAppointmentScreen from './src/screens/appointments/AllAppointmentScreen';
import UpcomingAppointmentScreen from './src/screens/appointments/UpcomingAppointmentScreen';
import CancelledAppointmentScreen from './src/screens/appointments/CancelledAppointmentScreen';
import CancelAppointmentScreen from './src/screens/appointments/CancelAppointmentScreen';

// OTHER
import ChatScreen from './src/screens/support/ChatScreen';
import MyProfileScreen from './src/screens/profile/MyProfileScreen';
import EditProfileScreen from './src/screens/profile/EditProfileScreen';
import SettingsScreen from './src/screens/profile/SettingsScreen';
import NotificationSettingsScreen from './src/screens/profile/NotificationSettingsScreen';
import PasswordManagerScreen from './src/screens/profile/PasswordManagerScreen';
import PrivacyPolicyScreen from './src/screens/profile/PrivacyPolicyScreen';
import HelpCenterScreen from './src/screens/support/HelpCenterScreen';
import PaymentMethodsScreen from './src/screens/profile/PaymentMethodsScreen';
import FaqSupportScreen from './src/screens/support/FaqSupportScreen';
import TelehealthCallScreen from './src/screens/support/TelehealthCallScreen';
import MedicationTrackerScreen from './src/screens/health/MedicationTrackerScreen';
import SkinDiaryScreen from './src/screens/health/SkinDiaryScreen';
import RatingScreen from './src/screens/support/RatingScreen';
import ReviewScreen from './src/screens/support/ReviewScreen';

// MEDICAL SCREENS
import MedicalHistoryScreen from './src/screens/health/MedicalHistoryScreen';
import HealthOverviewScreen from './src/screens/health/HealthOverviewScreen';
import SymptomsScreen from './src/screens/health/SymptomsScreen';
import SymptomDetailsScreen from './src/screens/health/SymptomDetailsScreen';
import DiagnosisScreen from './src/screens/health/DiagnosisScreen';
import DiagnosisDetailsScreen from './src/screens/health/DiagnosisDetailsScreen';
import TreatmentScreen from './src/screens/health/TreatmentScreen';
import TreatmentDetailsScreen from './src/screens/health/TreatmentDetailsScreen';
import VaccinationScreen from './src/screens/health/VaccinationScreen';
import VaccinationDetailsScreen from './src/screens/health/VaccinationDetailsScreen';
import BloodTestScreen from './src/screens/health/BloodTestScreen';
import TestResultsScreen from './src/screens/health/TestResultsScreen';
import AllergyScreen from './src/screens/health/AllergyScreen';
import EmergencyScreen from './src/screens/emergency/EmergencyScreen';
import InsuranceScreen from './src/screens/health/InsuranceScreen';
import InsuranceDetailsScreen from './src/screens/health/InsuranceDetailsScreen';
import HospitalScreen from './src/screens/health/HospitalScreen';
import HospitalDetailsScreen from './src/screens/health/HospitalDetailsScreen';
import PharmacyScreen from './src/screens/health/PharmacyScreen';
import PharmacyDetailsScreen from './src/screens/health/PharmacyDetailsScreen';
import HealthCalendarScreen from './src/screens/health/HealthCalendarScreen';
import SleepTrackerScreen from './src/screens/health/SleepTrackerScreen';
import WaterTrackerScreen from './src/screens/health/WaterTrackerScreen';
import HeartRateScreen from './src/screens/health/HeartRateScreen';
import BloodPressureScreen from './src/screens/health/BloodPressureScreen';
import WeightTrackerScreen from './src/screens/health/WeightTrackerScreen';
import HealthGoalsScreen from './src/screens/health/HealthGoalsScreen';
import MedicalDocumentsScreen from './src/screens/health/MedicalDocumentsScreen';
import DoctorReviewsScreen from './src/screens/doctors/DoctorReviewsScreen';
import EmergencyContactsScreen from './src/screens/emergency/EmergencyContactsScreen';

// NEW HEALTH SCREENS
import ClinicLocationsScreen from './src/screens/health/ClinicLocationsScreen';
import LabResultsScreen from './src/screens/health/LabResultsScreen';
import PrescriptionScreen from './src/screens/health/PrescriptionScreen';
import WellnessTipsScreen from './src/screens/health/WellnessTipsScreen';

const Stack = createNativeStackNavigator();

const routeMap: Record<string, string> = {
  splash: 'Splash',
  welcome: 'Welcome',
  login: 'Login',
  hello: 'Hello',
  signup: 'SignUp',
  password: 'Password',
  forgotpassword: 'ForgotPassword',
  deleteaccount: 'DeleteAccount',

  home: 'Home',
  doctors: 'Doctors',
  doctorinfo: 'DoctorInfo',
  favoritedoctors: 'FavoriteDoctors',
  favoriteservices: 'FavoriteServices',
  maledoctors: 'MaleDoctors',
  femaledoctors: 'FemaleDoctors',

  calendar: 'Calendar',
  schedule: 'Calendar',
  chat: 'Chat',

  profile: 'Profile',
  myprofile: 'Profile',
  settings: 'Settings',
  editprofile: 'EditProfile',

  allappointments: 'AllAppointments',
  upcomingappointment: 'UpcomingAppointment',
  cancelledappointments: 'CancelledAppointments',
  cancelappointment: 'CancelAppointment',

  notificationsettings: 'NotificationSettings',
  passwordmanager: 'PasswordManager',
  privacypolicy: 'PrivacyPolicy',
  helpcenter: 'HelpCenter',
  paymentmethods: 'PaymentMethods',
  faqsupport: 'FaqSupport',
  telehealthcall: 'TelehealthCall',

  medicationtracker: 'MedicationTracker',
  skindiary: 'SkinDiary',
  rating: 'Rating',
  review: 'Review',

  medicalhistory: 'MedicalHistory',
  healthoverview: 'HealthOverview',
  symptoms: 'Symptoms',
  symptomdetails: 'SymptomDetails',
  diagnosis: 'Diagnosis',
  diagnosisdetails: 'DiagnosisDetails',
  treatment: 'Treatment',
  treatmentdetails: 'TreatmentDetails',
  vaccination: 'Vaccination',
  vaccinationdetails: 'VaccinationDetails',
  bloodtest: 'BloodTest',
  testresults: 'TestResults',
  allergy: 'Allergy',
  emergency: 'Emergency',
  insurance: 'Insurance',
  insurancedetails: 'InsuranceDetails',
  hospital: 'Hospital',
  hospitaldetails: 'HospitalDetails',
  pharmacy: 'Pharmacy',
  pharmacydetails: 'PharmacyDetails',
  healthcalendar: 'HealthCalendar',
  sleeptracker: 'SleepTracker',
  watertracker: 'WaterTracker',
  heartrate: 'HeartRate',
  bloodpressure: 'BloodPressure',
  weighttracker: 'WeightTracker',
  healthgoals: 'HealthGoals',
  medicaldocuments: 'MedicalDocuments',
  doctorreviews: 'DoctorReviews',
  emergencycontacts: 'EmergencyContacts',

  // NEW HEALTH ROUTES
  prescription: 'Prescription',
  labresults: 'LabResults',
  wellnesstips: 'WellnessTips',
  cliniclocations: 'ClinicLocations',
};

function getNavigation(navigation: any) {
  const goTo = (screen: string) => {
    const route = routeMap[screen.toLowerCase()] || screen;
    navigation.navigate(route);
  };

  return Object.assign(goTo, {
    navigate: goTo,
    goBack: () => navigation.goBack(),
  });
}

export default function App() {
  return (
    <LanguageProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Splash"
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
          }}
        >
          {/* AUTH */}
          <Stack.Screen name="Splash">
            {({ navigation }) => (
              <SplashScreen navigation={getNavigation(navigation)} />
            )}
          </Stack.Screen>

          <Stack.Screen name="Welcome">
            {({ navigation }) => (
              <WelcomeScreen navigation={getNavigation(navigation)} />
            )}
          </Stack.Screen>

          <Stack.Screen name="Login">
            {({ navigation }) => (
              <LoginScreen navigation={getNavigation(navigation)} />
            )}
          </Stack.Screen>

          <Stack.Screen name="Hello">
            {({ navigation }) => (
              <HelloScreen navigation={getNavigation(navigation)} />
            )}
          </Stack.Screen>

          <Stack.Screen name="SignUp">
            {({ navigation }) => (
              <SignUpScreen navigation={getNavigation(navigation)} />
            )}
          </Stack.Screen>

          <Stack.Screen name="Password">
            {({ navigation }) => (
              <PasswordScreen navigation={getNavigation(navigation)} />
            )}
          </Stack.Screen>

          <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
          <Stack.Screen name="DeleteAccount" component={DeleteAccountScreen} />

          {/* MAIN */}
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Doctors" component={DoctorsScreen} />
          <Stack.Screen name="DoctorInfo" component={DoctorInfoScreen} />
          <Stack.Screen name="FavoriteDoctors" component={FavoriteDoctorsScreen} />
          <Stack.Screen name="FavoriteServices" component={FavoriteServicesScreen} />
          <Stack.Screen name="MaleDoctors" component={MaleDoctorsScreen} />
          <Stack.Screen name="FemaleDoctors" component={FemaleDoctorsScreen} />

          {/* APPOINTMENTS */}
          <Stack.Screen name="Calendar" component={ScheduleScreen} />
          <Stack.Screen name="Chat" component={ChatScreen} />
          <Stack.Screen name="AllAppointments" component={AllAppointmentScreen} />
          <Stack.Screen name="UpcomingAppointment" component={UpcomingAppointmentScreen} />
          <Stack.Screen name="CancelledAppointments" component={CancelledAppointmentScreen} />
          <Stack.Screen name="CancelAppointment" component={CancelAppointmentScreen} />

          {/* PROFILE AND SETTINGS */}
          <Stack.Screen name="Profile" component={MyProfileScreen} />
          <Stack.Screen name="EditProfile" component={EditProfileScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
          <Stack.Screen name="NotificationSettings" component={NotificationSettingsScreen} />
          <Stack.Screen name="PasswordManager" component={PasswordManagerScreen} />
          <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} />
          <Stack.Screen name="HelpCenter" component={HelpCenterScreen} />
          <Stack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
          <Stack.Screen name="FaqSupport" component={FaqSupportScreen} />
          <Stack.Screen name="TelehealthCall" component={TelehealthCallScreen} />

          {/* OTHER */}
          <Stack.Screen name="MedicationTracker" component={MedicationTrackerScreen} />
          <Stack.Screen name="SkinDiary" component={SkinDiaryScreen} />
          <Stack.Screen name="Rating" component={RatingScreen} />
          <Stack.Screen name="Review" component={ReviewScreen} />

          {/* MEDICAL SCREENS */}
          <Stack.Screen name="MedicalHistory" component={MedicalHistoryScreen} />
          <Stack.Screen name="HealthOverview" component={HealthOverviewScreen} />
          <Stack.Screen name="Symptoms" component={SymptomsScreen} />
          <Stack.Screen name="SymptomDetails" component={SymptomDetailsScreen} />
          <Stack.Screen name="Diagnosis" component={DiagnosisScreen} />
          <Stack.Screen name="DiagnosisDetails" component={DiagnosisDetailsScreen} />
          <Stack.Screen name="Treatment" component={TreatmentScreen} />
          <Stack.Screen name="TreatmentDetails" component={TreatmentDetailsScreen} />
          <Stack.Screen name="Vaccination" component={VaccinationScreen} />
          <Stack.Screen name="VaccinationDetails" component={VaccinationDetailsScreen} />
          <Stack.Screen name="BloodTest" component={BloodTestScreen} />
          <Stack.Screen name="TestResults" component={TestResultsScreen} />
          <Stack.Screen name="Allergy" component={AllergyScreen} />
          <Stack.Screen name="Emergency" component={EmergencyScreen} />
          <Stack.Screen name="Insurance" component={InsuranceScreen} />
          <Stack.Screen name="InsuranceDetails" component={InsuranceDetailsScreen} />
          <Stack.Screen name="Hospital" component={HospitalScreen} />
          <Stack.Screen name="HospitalDetails" component={HospitalDetailsScreen} />
          <Stack.Screen name="Pharmacy" component={PharmacyScreen} />
          <Stack.Screen name="PharmacyDetails" component={PharmacyDetailsScreen} />
          <Stack.Screen name="HealthCalendar" component={HealthCalendarScreen} />
          <Stack.Screen name="SleepTracker" component={SleepTrackerScreen} />
          <Stack.Screen name="WaterTracker" component={WaterTrackerScreen} />
          <Stack.Screen name="HeartRate" component={HeartRateScreen} />
          <Stack.Screen name="BloodPressure" component={BloodPressureScreen} />
          <Stack.Screen name="WeightTracker" component={WeightTrackerScreen} />
          <Stack.Screen name="HealthGoals" component={HealthGoalsScreen} />
          <Stack.Screen name="MedicalDocuments" component={MedicalDocumentsScreen} />
          <Stack.Screen name="DoctorReviews" component={DoctorReviewsScreen} />
          <Stack.Screen name="EmergencyContacts" component={EmergencyContactsScreen} />

          {/* NEW HEALTH SCREENS */}
          <Stack.Screen name="Prescription" component={PrescriptionScreen} />
          <Stack.Screen name="LabResults" component={LabResultsScreen} />
          <Stack.Screen name="WellnessTips" component={WellnessTipsScreen} />
          <Stack.Screen name="ClinicLocations" component={ClinicLocationsScreen} />

          {/* NAVIGATION ALIASES */}
          <Stack.Screen name="AllAppointment" component={AllAppointmentScreen} />
          <Stack.Screen name="CancelledAppointment" component={CancelledAppointmentScreen} />
          <Stack.Screen name="Schedule" component={ScheduleScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </LanguageProvider>
  );
}
