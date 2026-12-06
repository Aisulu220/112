import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useAppointments } from "../../hooks/useAppointments";
import { useLanguage } from "../../context/LanguageContext";
import { Appointment } from "../../types/appointment";

type Step = "profile" | "datetime" | "summary";
type PatientType = "Yourself" | "Another Person";
type Gender = "Male" | "Female" | "Other";

const TIME_SLOTS = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
];

const WEEKDAYS: Record<string, string[]> = {
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  ru: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
  kk: ["Жс", "Дс", "Сс", "Ср", "Бс", "Жм", "Сб"],
};

const LOCALES: Record<string, string> = {
  en: "en-US",
  ru: "ru-RU",
  kk: "kk-KZ",
};

interface Props {
  navigation?: any;
  onBack?: () => void;
  route?: any;
}

export default function ScheduleScreen({
  navigation,
  onBack,
  route,
}: Props) {
  const { t, language } = useLanguage();
  const [appointments, setAppointments] = useAppointments();

  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();
  const daysInMonth = new Date(
    currentYear,
    currentMonth + 1,
    0
  ).getDate();
  const firstWeekday = new Date(
    currentYear,
    currentMonth,
    1
  ).getDay();

  const existingAppointment = route?.params?.appointment;

  const [step, setStep] = useState<Step>("profile");

  const [selectedCalendarDay, setSelectedCalendarDay] = useState<number>(() => {
    const match = String(existingAppointment?.date || "").match(/\b(\d{1,2})\b/);
    const day = Number(match?.[1]);

    if (day >= 1 && day <= daysInMonth) {
      return day;
    }

    return Math.min(24, daysInMonth);
  });

  const [selectedTime, setSelectedTime] = useState<string>(
    existingAppointment?.time || "10:00 AM"
  );

  const [patientType, setPatientType] = useState<PatientType>(
    existingAppointment?.patientType || "Yourself"
  );

  const [age, setAge] = useState<string>(
    existingAppointment?.age || "30+"
  );

  const [gender, setGender] = useState<Gender>(
    existingAppointment?.gender || "Female"
  );

  const [problemText, setProblemText] = useState<string>(
    existingAppointment?.problemText || ""
  );

  const locale = LOCALES[language] || LOCALES.en;
  const weekdayLabels = WEEKDAYS[language] || WEEKDAYS.en;

  const monthName = new Intl.DateTimeFormat(locale, {
    month: "long",
  }).format(new Date(currentYear, currentMonth, 1));

  const calendarTitle = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(new Date(currentYear, currentMonth, 1));

  const formatAppointmentDate = (day: number) => {
    return new Intl.DateTimeFormat(locale, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(currentYear, currentMonth, day));
  };

  const stepLabels = {
    en: {
      doctor: "Doctor",
      timeSlot: "Time Slot",
      appointment: "Appointment",
    },
    ru: {
      doctor: "Врач",
      timeSlot: "Время",
      appointment: "Запись",
    },
    kk: {
      doctor: "Дәрігер",
      timeSlot: "Уақыт",
      appointment: "Қабылдау",
    },
  }[language] || {
    doctor: "Doctor",
    timeSlot: "Time Slot",
    appointment: "Appointment",
  };

  const specialtyLabels: Record<string, string> = {
    en: "Dermato-Endocrinology",
    ru: "Дермато-эндокринология",
    kk: "Дермато-эндокринология",
  };

  const specialty =
    specialtyLabels[language] || specialtyLabels.en;

  const handleConfirmAppointment = () => {
    const appointmentDate = formatAppointmentDate(selectedCalendarDay);
    const existingId = existingAppointment?.id;

    const updatedAppointment: Appointment = {
      id: existingId ?? Date.now(),
      doctor: "Dr. Olivia Turner, M.D.",
      specialty,
      date: appointmentDate,
      time: selectedTime,
      status: "Upcoming",
      initials: "OT",
      patientType,
      age,
      gender,
      problemText: problemText.trim(),
    };

    setAppointments((previous) => {
      if (existingId !== undefined) {
        const exists = previous.some(
          (item) => item.id === existingId
        );

        if (exists) {
          return previous.map((item) =>
            item.id === existingId
              ? {
                  ...item,
                  ...updatedAppointment,
                  cancelReason: undefined,
                  cancelComment: undefined,
                }
              : item
          );
        }
      }

      return [...previous, updatedAppointment];
    });

    navigation?.navigate?.("UpcomingAppointment");
  };

  const handleBack = () => {
    if (step === "summary") {
      setStep("datetime");
      return;
    }

    if (step === "datetime") {
      setStep("profile");
      return;
    }

    if (onBack) {
      onBack();
    } else if (navigation?.goBack) {
      navigation.goBack();
    }
  };

  const renderStepTab = (
    tabStep: Step,
    label: string
  ) => (
    <TouchableOpacity
      key={tabStep}
      style={[
        styles.stepTab,
        step === tabStep && styles.stepTabActive,
      ]}
      onPress={() => setStep(tabStep)}
      accessibilityRole="button"
      accessibilityState={{ selected: step === tabStep }}
    >
      <Text
        style={[
          styles.stepTabText,
          step === tabStep && styles.stepTabTextActive,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  const renderBackButton = () => (
    <TouchableOpacity
      onPress={handleBack}
      accessibilityRole="button"
      accessibilityLabel={
        language === "kk"
          ? "Артқа"
          : language === "ru"
          ? "Назад"
          : "Go back"
      }
    >
      <Text style={styles.backArrow}>{"<"}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.stepSwitcher}>
        {renderStepTab("profile", stepLabels.doctor)}
        {renderStepTab("datetime", stepLabels.timeSlot)}
        {renderStepTab("summary", stepLabels.appointment)}
      </View>

      {step === "profile" && (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.topHeader}>
            {renderBackButton()}

            <TouchableOpacity
              style={styles.primaryPillBtn}
              onPress={() => setStep("datetime")}
            >
              <Text style={styles.primaryPillText}>
                {t("schedule")}
              </Text>
            </TouchableOpacity>

            <View style={styles.miniActions}>
              <View style={styles.miniCircle}>
                <Text style={styles.miniGlyph}>📞</Text>
              </View>
              <View style={styles.miniCircle}>
                <Text style={styles.miniGlyph}>💬</Text>
              </View>
              <View style={styles.miniCircle}>
                <Text style={styles.miniGlyph}>♡</Text>
              </View>
            </View>
          </View>

          <View style={styles.doctorProfileCard}>
            <View style={styles.avatarBox}>
              <Text style={styles.avatarInitials}>OT</Text>
            </View>

            <View style={styles.doctorMeta}>
              <View style={styles.expBadge}>
                <Text style={styles.expBadgeText}>
                  {t("yearsExperience")}
                </Text>
              </View>

              <Text style={styles.doctorName}>
                Dr. Olivia Turner, M.D.
              </Text>

              <Text style={styles.doctorSpec}>
                {specialty}
              </Text>

              <View style={styles.statsRow}>
                <Text style={styles.statChip}>★ 5</Text>
                <Text style={styles.statChip}>💬 60</Text>
                <Text style={styles.statChip}>
                  🕒 Mon–Sat · 9:00–17:00
                </Text>
              </View>
            </View>
          </View>

          <Text style={styles.sectionHeading}>
            {t("profile")}
          </Text>

          <Text style={styles.bodyCopy}>
            {t("doctorProfileText")}
          </Text>

          <Text style={styles.sectionHeading}>
            {t("focus")}
          </Text>

          <Text style={styles.bodyCopy}>
            {t("focusText")}
          </Text>

          <View style={styles.calendarCard}>
            <View style={styles.calendarHeader}>
              <Text style={styles.calendarMonth}>
                {calendarTitle}
              </Text>

              <Text style={styles.calendarHint}>
                {t("selectDate")}
              </Text>
            </View>

            <View style={styles.weekdayRow}>
              {weekdayLabels.map((day, index) => (
                <Text key={`${day}-${index}`} style={styles.weekdayText}>
                  {day}
                </Text>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {Array.from(
                { length: firstWeekday },
                (_, index) => (
                  <View
                    key={`empty-${index}`}
                    style={styles.calDayCell}
                  />
                )
              )}

              {Array.from(
                { length: daysInMonth },
                (_, index) => index + 1
              ).map((dayNum) => {
                const isSelected =
                  dayNum === selectedCalendarDay;

                return (
                  <TouchableOpacity
                    key={dayNum}
                    style={[
                      styles.calDayCell,
                      isSelected && styles.calDaySelected,
                    ]}
                    onPress={() =>
                      setSelectedCalendarDay(dayNum)
                    }
                  >
                    <Text
                      style={[
                        styles.calDayText,
                        isSelected && styles.calDayTextSelected,
                      ]}
                    >
                      {dayNum}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <TouchableOpacity
            style={styles.fullBlueBtn}
            onPress={() => setStep("datetime")}
          >
            <Text style={styles.fullBlueBtnText}>
              {t("chooseTimeSlot")}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {step === "datetime" && (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.topHeader}>
            {renderBackButton()}

            <Text style={styles.screenTitleBlue}>
              Dr. Olivia Turner, M.D.
            </Text>

            <View style={styles.miniActions}>
              <View style={styles.miniCircle}>
                <Text style={styles.miniGlyph}>📞</Text>
              </View>
              <View style={styles.miniCircle}>
                <Text style={styles.miniGlyph}>💬</Text>
              </View>
              <View style={styles.miniCircle}>
                <Text style={styles.miniGlyph}>★</Text>
              </View>
            </View>
          </View>

          <View style={styles.selectedDateCard}>
            <Text style={styles.selectedDateLabel}>
              {t("selectDate")}
            </Text>
            <Text style={styles.selectedDateValue}>
              {formatAppointmentDate(selectedCalendarDay)}
            </Text>
          </View>

          <View style={styles.daysStrip}>
            {Array.from(
              { length: Math.min(6, daysInMonth) },
              (_, index) => {
                const startDay = Math.max(
                  1,
                  Math.min(
                    selectedCalendarDay - 2,
                    daysInMonth - 5
                  )
                );

                return startDay + index;
              }
            ).map((dayNum) => {
              const active =
                dayNum === selectedCalendarDay;

              const weekday = weekdayLabels[
                new Date(
                  currentYear,
                  currentMonth,
                  dayNum
                ).getDay()
              ];

              return (
                <TouchableOpacity
                  key={dayNum}
                  style={[
                    styles.dayPill,
                    active && styles.dayPillActive,
                  ]}
                  onPress={() =>
                    setSelectedCalendarDay(dayNum)
                  }
                >
                  <Text
                    style={[
                      styles.dayDateText,
                      active && styles.whiteText,
                    ]}
                  >
                    {dayNum}
                  </Text>

                  <Text
                    style={[
                      styles.dayNameText,
                      active && styles.whiteText,
                    ]}
                  >
                    {weekday}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.sectionHeading}>
            {t("availableTime")}
          </Text>

          <View style={styles.slotsGrid}>
            {TIME_SLOTS.map((slot) => {
              const active = slot === selectedTime;

              return (
                <TouchableOpacity
                  key={slot}
                  style={[
                    styles.slotChip,
                    active && styles.slotChipActive,
                  ]}
                  onPress={() => setSelectedTime(slot)}
                >
                  <Text
                    style={[
                      styles.slotText,
                      active && styles.whiteText,
                    ]}
                  >
                    {slot}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.sectionHeading}>
            {t("patientDetails")}
          </Text>

          <View style={styles.rowGap}>
            {(["Yourself", "Another Person"] as const).map(
              (type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.choicePill,
                    patientType === type &&
                      styles.choicePillActive,
                  ]}
                  onPress={() => setPatientType(type)}
                >
                  <Text
                    style={[
                      styles.choiceText,
                      patientType === type && styles.whiteText,
                    ]}
                  >
                    {type === "Yourself"
                      ? t("yourself")
                      : t("anotherPerson")}
                  </Text>
                </TouchableOpacity>
              )
            )}
          </View>

          <Text style={styles.fieldLabel}>
            {t("age")}
          </Text>

          <View style={styles.rowGap}>
            {["20s", "30+", "40+"].map((ageOption) => (
              <TouchableOpacity
                key={ageOption}
                style={[
                  styles.smallChip,
                  age === ageOption && styles.choicePillActive,
                ]}
                onPress={() => setAge(ageOption)}
              >
                <Text
                  style={[
                    styles.choiceText,
                    age === ageOption && styles.whiteText,
                  ]}
                >
                  {ageOption}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.fieldLabel}>
            {t("gender")}
          </Text>

          <View style={styles.rowGap}>
            {(["Male", "Female", "Other"] as const).map(
              (genderOption) => (
                <TouchableOpacity
                  key={genderOption}
                  style={[
                    styles.smallChip,
                    gender === genderOption &&
                      styles.choicePillActive,
                  ]}
                  onPress={() => setGender(genderOption)}
                >
                  <Text
                    style={[
                      styles.choiceText,
                      gender === genderOption &&
                        styles.whiteText,
                    ]}
                  >
                    {genderOption === "Male"
                      ? t("male")
                      : genderOption === "Female"
                      ? t("female")
                      : t("other")}
                  </Text>
                </TouchableOpacity>
              )
            )}
          </View>

          <Text style={styles.fieldLabel}>
            {t("describeProblem")}
          </Text>

          <TextInput
            style={styles.textArea}
            placeholder={t("symptomsPlaceholder")}
            placeholderTextColor="#8A94A6"
            multiline
            maxLength={500}
            value={problemText}
            onChangeText={setProblemText}
            textAlignVertical="top"
          />

          <Text style={styles.characterCount}>
            {problemText.length}/500
          </Text>

          <TouchableOpacity
            style={styles.fullBlueBtn}
            onPress={() => setStep("summary")}
          >
            <Text style={styles.fullBlueBtnText}>
              {t("continue")}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {step === "summary" && (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.topHeader}>
            {renderBackButton()}

            <Text style={styles.screenTitleBlue}>
              {t("yourAppointment")}
            </Text>

            <View style={{ width: 20 }} />
          </View>

          <View style={styles.summaryDoctorCard}>
            <View style={styles.avatarBoxSmall}>
              <Text style={styles.avatarInitialsSmall}>
                OT
              </Text>
            </View>

            <View style={styles.flex1}>
              <Text style={styles.doctorName}>
                Dr. Olivia Turner, M.D.
              </Text>

              <Text style={styles.doctorSpec}>
                {specialty}
              </Text>

              <Text style={styles.ratingInline}>
                ★ 5 · Almaty Clinic
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              {t("dateTime")}
            </Text>

            <Text style={styles.summaryValue}>
              {formatAppointmentDate(selectedCalendarDay)}
              {" · "}
              {selectedTime}
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              {t("patient")}
            </Text>

            <Text style={styles.summaryValue}>
              {patientType === "Yourself"
                ? t("yourself")
                : t("anotherPerson")}
              {" · "}
              {age}
              {" · "}
              {gender === "Male"
                ? t("male")
                : gender === "Female"
                ? t("female")
                : t("other")}
            </Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionHeading}>
            {t("notes")}
          </Text>

          <Text style={styles.bodyCopy}>
            {problemText.trim() || t("routineNotes")}
          </Text>

          <TouchableOpacity
            style={styles.fullBlueBtn}
            onPress={handleConfirmAppointment}
          >
            <Text style={styles.fullBlueBtnText}>
              {t("confirmAppointment")}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  flex1: {
    flex: 1,
  },
  stepSwitcher: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginTop: 8,
    backgroundColor: "#EEF2FF",
    borderRadius: 12,
    padding: 4,
    gap: 4,
  },
  stepTab: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 9,
    alignItems: "center",
  },
  stepTabActive: {
    backgroundColor: "#2260FF",
  },
  stepTabText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#333D59",
  },
  stepTabTextActive: {
    color: "#FFFFFF",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 28,
  },
  topHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  backArrow: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2260FF",
    paddingHorizontal: 4,
  },
  screenTitleBlue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2260FF",
  },
  primaryPillBtn: {
    backgroundColor: "#2260FF",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
  },
  primaryPillText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  miniActions: {
    flexDirection: "row",
    gap: 6,
  },
  miniCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#CAD6FF",
    alignItems: "center",
    justifyContent: "center",
  },
  miniGlyph: {
    fontSize: 11,
  },
  doctorProfileCard: {
    flexDirection: "row",
    backgroundColor: "#F4F7FF",
    borderRadius: 18,
    padding: 12,
    gap: 12,
    marginBottom: 14,
  },
  avatarBox: {
    width: 68,
    height: 78,
    borderRadius: 14,
    backgroundColor: "#CAD6FF",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitials: {
    fontSize: 20,
    fontWeight: "800",
    color: "#2260FF",
  },
  doctorMeta: {
    flex: 1,
  },
  expBadge: {
    backgroundColor: "#2260FF",
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    marginBottom: 4,
  },
  expBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "600",
  },
  doctorName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1F2937",
  },
  doctorSpec: {
    fontSize: 12,
    color: "#4B5563",
    marginBottom: 6,
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  statChip: {
    fontSize: 10.5,
    color: "#2260FF",
    backgroundColor: "#E4ECFF",
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 8,
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2260FF",
    marginTop: 8,
    marginBottom: 6,
  },
  bodyCopy: {
    fontSize: 12.5,
    color: "#4B5563",
    lineHeight: 18,
  },
  calendarCard: {
    marginTop: 14,
    backgroundColor: "#EEF2FF",
    borderRadius: 16,
    padding: 12,
  },
  calendarHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    flexWrap: "wrap",
    gap: 6,
  },
  calendarMonth: {
    fontSize: 13,
    fontWeight: "700",
    color: "#2260FF",
    textTransform: "capitalize",
  },
  calendarHint: {
    fontSize: 11,
    color: "#6B7280",
  },
  weekdayRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 6,
  },
  weekdayText: {
    width: 34,
    textAlign: "center",
    fontSize: 10,
    color: "#6B7280",
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    gap: 6,
  },
  calDayCell: {
    width: "12%",
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  calDaySelected: {
    backgroundColor: "#2260FF",
  },
  calDayText: {
    fontSize: 12,
    color: "#1F2937",
  },
  calDayTextSelected: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  selectedDateCard: {
    backgroundColor: "#F4F7FF",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  selectedDateLabel: {
    fontSize: 11,
    color: "#6B7280",
    marginBottom: 4,
  },
  selectedDateValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2260FF",
    textTransform: "capitalize",
  },
  daysStrip: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#CAD6FF",
    padding: 8,
    borderRadius: 16,
    marginBottom: 12,
    gap: 4,
  },
  dayPill: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  dayPillActive: {
    backgroundColor: "#2260FF",
  },
  dayDateText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1F2937",
  },
  dayNameText: {
    fontSize: 10,
    color: "#6B7280",
  },
  slotsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 8,
  },
  slotChip: {
    width: "31%",
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: "#EEF2FF",
    alignItems: "center",
  },
  slotChipActive: {
    backgroundColor: "#2260FF",
  },
  slotText: {
    fontSize: 11.5,
    fontWeight: "600",
    color: "#2260FF",
  },
  fieldLabel: {
    fontSize: 12.5,
    fontWeight: "600",
    color: "#1F2937",
    marginTop: 10,
    marginBottom: 6,
  },
  rowGap: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },
  choicePill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
    backgroundColor: "#EEF2FF",
  },
  choicePillActive: {
    backgroundColor: "#2260FF",
  },
  choiceText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#2260FF",
  },
  smallChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: "#EEF2FF",
  },
  textArea: {
    backgroundColor: "#EEF2FF",
    borderRadius: 14,
    padding: 12,
    minHeight: 76,
    fontSize: 12.5,
    color: "#1F2937",
    textAlignVertical: "top",
    marginTop: 4,
  },
  characterCount: {
    textAlign: "right",
    color: "#8A94A6",
    fontSize: 10,
    marginTop: 4,
  },
  summaryDoctorCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  avatarBoxSmall: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#CAD6FF",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitialsSmall: {
    fontSize: 16,
    fontWeight: "800",
    color: "#2260FF",
  },
  ratingInline: {
    fontSize: 11.5,
    color: "#2260FF",
    marginTop: 3,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 10,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
    gap: 12,
  },
  summaryLabel: {
    fontSize: 12,
    color: "#6B7280",
  },
  summaryValue: {
    flex: 1,
    textAlign: "right",
    fontSize: 12.5,
    fontWeight: "600",
    color: "#1F2937",
  },
  fullBlueBtn: {
    marginTop: 18,
    backgroundColor: "#2260FF",
    paddingVertical: 13,
    borderRadius: 24,
    alignItems: "center",
  },
  fullBlueBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  whiteText: {
    color: "#FFFFFF",
  },
});
