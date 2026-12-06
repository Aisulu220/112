import React from 'react';
import {
  Text,
  ScrollView,
  SafeAreaView,
} from 'react-native';

import ProfileHeader from '../../components/profile/ProfileHeader';
import { profileStyles as styles } from '../../styles/profileStyles';
import { useLanguage } from '../../context/LanguageContext';

const translations = {
  en: {
    title: 'Privacy Policy',
    terms: 'Terms & Conditions',
    policy: `Welcome to our Medical Health Mobile Application.

1. Information Collection

Our application may collect basic account information, including your name, email address and phone number. This information is used to provide application services.

2. Personal Information

Your personal information should be handled securely. Users should only provide information required for the application features.

3. Medical Information

Medical information should be treated as confidential. Do not use this demo application as a replacement for professional medical advice.

4. Data Security

We aim to protect account information from unauthorized access. Actual security requires a properly configured backend and secure storage.

5. Third Party Services

Some application functions may use third-party services. Their privacy practices may differ.

6. User Rights

Users should have access to their account information and appropriate ways to request changes or account deletion.

7. Contact

For questions about this policy, contact our support team.`,
    conditions: `1. By using the application, you agree to these demo terms.

2. You are responsible for maintaining the security of your account.

3. Appointment information displayed in this demonstration is not a confirmed medical booking.

4. Information in this application is provided for demonstration purposes.

5. The application should not replace consultation with a qualified healthcare professional.`,
  },
  ru: {
    title: 'Политика конфиденциальности',
    terms: 'Условия использования',
    policy: `Добро пожаловать в наше мобильное приложение для здоровья.

1. Сбор информации

Приложение может собирать основные данные аккаунта, включая имя, адрес электронной почты и номер телефона. Эта информация используется для предоставления услуг приложения.

2. Личная информация

Ваша личная информация должна храниться в безопасности. Пользователям следует предоставлять только данные, необходимые для работы функций приложения.

3. Медицинская информация

Медицинская информация должна считаться конфиденциальной. Не используйте демонстрационную версию приложения вместо профессиональной медицинской консультации.

4. Безопасность данных

Мы стремимся защитить данные аккаунта от несанкционированного доступа. Для реальной защиты необходимы правильно настроенный сервер и безопасное хранение данных.

5. Сторонние сервисы

Некоторые функции приложения могут использовать сторонние сервисы. Их правила конфиденциальности могут отличаться.

6. Права пользователей

Пользователи должны иметь доступ к информации своего аккаунта и возможность запросить её изменение или удаление аккаунта.

7. Контакты

По вопросам этой политики обращайтесь в нашу службу поддержки.`,
    conditions: `1. Используя приложение, вы соглашаетесь с этими демонстрационными условиями.

2. Вы несёте ответственность за безопасность своего аккаунта.

3. Информация о записях на приём в этой демонстрационной версии не является подтверждённой медицинской записью.

4. Информация в приложении предоставляется в демонстрационных целях.

5. Приложение не заменяет консультацию квалифицированного медицинского специалиста.`,
  },
  kk: {
    title: 'Құпиялылық саясаты',
    terms: 'Пайдалану шарттары',
    policy: `Медициналық денсаулық мобильді қосымшасына қош келдіңіз!

1. Ақпарат жинау

Қосымша аты-жөніңіз, электрондық поштаңыз және телефон нөміріңіз сияқты негізгі аккаунт ақпараттарын жинауы мүмкін. Бұл ақпарат қосымша қызметтерін ұсыну үшін пайдаланылады.

2. Жеке ақпарат

Сіздің жеке ақпаратыңыз қауіпсіз сақталуы керек. Пайдаланушылар қосымша функцияларына қажетті ақпаратты ғана ұсынуы тиіс.

3. Медициналық ақпарат

Медициналық ақпарат құпия болып саналады. Бұл демонстрациялық қосымшаны кәсіби медициналық кеңестің орнына пайдаланбаңыз.

4. Деректер қауіпсіздігі

Біз аккаунт ақпаратын рұқсатсыз қол жеткізуден қорғауға тырысамыз. Нақты қауіпсіздік үшін дұрыс бапталған сервер және қауіпсіз сақтау жүйесі қажет.

5. Үшінші тарап қызметтері

Қосымшаның кейбір функциялары үшінші тарап қызметтерін пайдалануы мүмкін. Олардың құпиялылық ережелері өзгеше болуы мүмкін.

6. Пайдаланушы құқықтары

Пайдаланушылар өз аккаунты туралы ақпаратқа қол жеткізіп, оны өзгертуге немесе аккаунтты жоюға сұрау жібере алуы керек.

7. Байланыс

Осы саясат бойынша сұрақтарыңыз болса, қолдау қызметіне хабарласыңыз.`,
    conditions: `1. Қосымшаны пайдалану арқылы сіз осы демонстрациялық шарттармен келісесіз.

2. Аккаунтыңыздың қауіпсіздігін сақтау өз жауапкершілігіңізде.

3. Бұл демонстрациялық нұсқада көрсетілген қабылдауға жазылу ақпараты нақты расталған медициналық жазылу болып саналмайды.

4. Қосымшадағы ақпарат демонстрация мақсатында ұсынылған.

5. Қосымша білікті медицина маманымен кеңесуді алмастырмайды.`,
  },
};

export default function PrivacyPolicyScreen({ navigation }: any) {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <SafeAreaView style={styles.container}>
      <ProfileHeader
        title={t.title}
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={{ paddingVertical: 10 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>
          {t.title}
        </Text>

        <Text style={styles.description}>
          {t.policy}
        </Text>

        <Text style={styles.sectionTitle}>
          {t.terms}
        </Text>

        <Text style={styles.description}>
          {t.conditions}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
