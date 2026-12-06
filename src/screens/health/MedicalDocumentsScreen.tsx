import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import { useLanguage } from '../../context/LanguageContext';
import { usePersistentState } from '../../hooks/usePersistentState';

type DocumentItem = {
  id: string;
  name: string;
  uri: string;
  mimeType?: string | null;
  size?: number | null;
};

const translations = {
  en: {
    title: 'Medical Documents',
    subtitle: 'Your health records in one place',
    myDocuments: 'My Documents',
    description: 'Manage and view your medical documents here.',
    add: 'Add document',
    loading: 'Selecting...',
    list: 'My files',
    empty: 'No documents yet',
    emptyText: 'Add your first medical document.',
    medicalCard: 'Medical card',
    lab: 'Laboratory results',
    doctor: 'Doctor reports',
    vaccine: 'Vaccination records',
    examples: 'Suggested document types',
    examplesText: 'Select a document type or upload your own file.',
    info: 'Your document list is saved on this device. File availability may depend on device storage.',
    open: 'Open',
    delete: 'Delete',
    cancel: 'Cancel',
    choose: 'Choose a document',
    deleteTitle: 'Delete document?',
    deleteText: 'This document will be removed from the list.',
    success: 'Document added successfully.',
    error: 'Could not select the document. Please try again.',
    file: 'Document',
    size: 'Size',
    noApp: 'No application available to open this file.',
  },
  ru: {
    title: 'Медицинские документы',
    subtitle: 'Ваши медицинские записи в одном месте',
    myDocuments: 'Мои документы',
    description: 'Просматривайте и управляйте медицинскими документами.',
    add: 'Добавить документ',
    loading: 'Выбор файла...',
    list: 'Мои файлы',
    empty: 'Документов пока нет',
    emptyText: 'Добавьте свой первый медицинский документ.',
    medicalCard: 'Медицинская карта',
    lab: 'Результаты анализов',
    doctor: 'Заключения врача',
    vaccine: 'Записи о вакцинации',
    examples: 'Типы документов',
    examplesText: 'Выберите тип документа или загрузите свой файл.',
    info: 'Список документов сохраняется на устройстве. Доступность самих файлов зависит от хранилища устройства.',
    open: 'Открыть',
    delete: 'Удалить',
    cancel: 'Отмена',
    choose: 'Выберите документ',
    deleteTitle: 'Удалить документ?',
    deleteText: 'Документ будет удалён из списка.',
    success: 'Документ успешно добавлен.',
    error: 'Не удалось выбрать документ. Попробуйте ещё раз.',
    file: 'Документ',
    size: 'Размер',
    noApp: 'Нет приложения для открытия этого файла.',
  },
  kk: {
    title: 'Медициналық құжаттар',
    subtitle: 'Денсаулық құжаттарыңыз бір жерде',
    myDocuments: 'Менің құжаттарым',
    description: 'Медициналық құжаттарыңызды осы жерден басқарыңыз.',
    add: 'Құжат қосу',
    loading: 'Файл таңдалуда...',
    list: 'Менің файлдарым',
    empty: 'Әзірге құжаттар жоқ',
    emptyText: 'Алғашқы медициналық құжатыңызды қосыңыз.',
    medicalCard: 'Медициналық карта',
    lab: 'Зертхана нәтижелері',
    doctor: 'Дәрігер қорытындысы',
    vaccine: 'Вакцинация құжаттары',
    examples: 'Құжат түрлері',
    examplesText: 'Құжат түрін таңдаңыз немесе өз файлыңызды жүктеңіз.',
    info: 'Құжаттар тізімі құрылғыда сақталады. Файлдардың қолжетімділігі құрылғы жадында сақталуына байланысты.',
    open: 'Ашу',
    delete: 'Жою',
    cancel: 'Бас тарту',
    choose: 'Құжатты таңдаңыз',
    deleteTitle: 'Құжатты жоясыз ба?',
    deleteText: 'Құжат тізімнен жойылады.',
    success: 'Құжат сәтті қосылды.',
    error: 'Құжатты таңдау мүмкін болмады. Қайталап көріңіз.',
    file: 'Құжат',
    size: 'Өлшемі',
    noApp: 'Бұл файлды ашуға арналған қолданба табылмады.',
  },
};

const formatSize = (bytes?: number | null) => {
  if (bytes == null || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export default function MedicalDocumentsScreen() {
  const { language } = useLanguage();
  const t =
    translations[language as keyof typeof translations] ?? translations.en;

  const [documents, setDocuments] = usePersistentState<DocumentItem[]>(
    'medicalDocuments',
    [],
  );
  const [loading, setLoading] = useState(false);

  const addDocument = async () => {
    if (loading) return;

    try {
      setLoading(true);

      const result = await DocumentPicker.getDocumentAsync({
        type: [
          'application/pdf',
          'image/*',
          'application/msword',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        ],
        copyToCacheDirectory: true,
        multiple: false,
      });

      if (result.canceled || !result.assets?.length) return;

      const file = result.assets[0];

      const newDocument: DocumentItem = {
        id: `${Date.now()}-${Math.random()}`,
        name: file.name || t.file,
        uri: file.uri,
        mimeType: file.mimeType,
        size: file.size,
      };

      setDocuments(previous => [newDocument, ...previous]);

      Alert.alert(t.success);
    } catch {
      Alert.alert(t.error);
    } finally {
      setLoading(false);
    }
  };

  const openDocument = async (uri: string) => {
    try {
      await Linking.openURL(uri);
    } catch {
      Alert.alert(t.noApp);
    }
  };

  const deleteDocument = (id: string) => {
    Alert.alert(t.deleteTitle, t.deleteText, [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.delete,
        style: 'destructive',
        onPress: () => {
          setDocuments(previous =>
            previous.filter(item => item.id !== id),
          );
        },
      },
    ]);
  };

  const documentTypes = [
    { id: 'medical', icon: 'document-text-outline' as const, title: t.medicalCard },
    { id: 'lab', icon: 'flask-outline' as const, title: t.lab },
    { id: 'doctor', icon: 'medkit-outline' as const, title: t.doctor },
    { id: 'vaccine', icon: 'shield-checkmark-outline' as const, title: t.vaccine },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerIcon}>
            <Ionicons name="folder-open-outline" size={30} color="#FFFFFF" />
          </View>

          <Text style={styles.title}>{t.title}</Text>
          <Text style={styles.subtitle}>{t.subtitle}</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.mainCard}>
            <View style={styles.mainIcon}>
              <Ionicons name="folder-open" size={35} color="#269B78" />
            </View>

            <Text style={styles.mainTitle}>{t.myDocuments}</Text>
            <Text style={styles.mainText}>{t.description}</Text>

            <TouchableOpacity
              style={[styles.addButton, loading && styles.disabledButton]}
              onPress={addDocument}
              disabled={loading}
              activeOpacity={0.8}
            >
              <Ionicons name="cloud-upload-outline" size={21} color="#FFFFFF" />
              <Text style={styles.addButtonText}>
                {loading ? t.loading : t.add}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>{t.list}</Text>

          {documents.length === 0 ? (
            <View style={styles.emptyCard}>
              <View style={styles.emptyIcon}>
                <Ionicons
                  name="document-text-outline"
                  size={38}
                  color="#269B78"
                />
              </View>
              <Text style={styles.emptyTitle}>{t.empty}</Text>
              <Text style={styles.emptyText}>{t.emptyText}</Text>
            </View>
          ) : (
            documents.map(document => (
              <View key={document.id} style={styles.documentCard}>
                <View style={styles.iconBox}>
                  <Ionicons
                    name="document-text-outline"
                    size={27}
                    color="#269B78"
                  />
                </View>

                <View style={styles.info}>
                  <Text style={styles.cardTitle} numberOfLines={1}>
                    {document.name}
                  </Text>
                  <Text style={styles.cardText}>
                    {document.size
                      ? `${t.size}: ${formatSize(document.size)}`
                      : t.file}
                  </Text>

                  <View style={styles.actions}>
                    <TouchableOpacity
                      onPress={() => openDocument(document.uri)}
                      style={styles.openButton}
                      activeOpacity={0.7}
                    >
                      <Ionicons name="eye-outline" size={16} color="#269B78" />
                      <Text style={styles.openText}>{t.open}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() => deleteDocument(document.id)}
                      style={styles.deleteButton}
                      activeOpacity={0.7}
                    >
                      <Ionicons name="trash-outline" size={16} color="#E05252" />
                      <Text style={styles.deleteText}>{t.delete}</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))
          )}

          <Text style={styles.sectionTitle}>{t.examples}</Text>
          <Text style={styles.sectionDescription}>{t.examplesText}</Text>

          {documentTypes.map(item => (
            <View key={item.id} style={styles.typeCard}>
              <View style={styles.iconBox}>
                <Ionicons name={item.icon} size={25} color="#269B78" />
              </View>
              <Text style={styles.typeTitle}>{item.title}</Text>
              <Ionicons
                name="checkmark-circle-outline"
                size={21}
                color="#269B78"
              />
            </View>
          ))}

          <View style={styles.tipCard}>
            <Ionicons
              name="information-circle-outline"
              size={23}
              color="#269B78"
            />
            <Text style={styles.tip}>{t.info}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F9F7',
  },
  header: {
    backgroundColor: '#269B78',
    paddingHorizontal: 24,
    paddingTop: 55,
    paddingBottom: 30,
    borderBottomLeftRadius: 27,
    borderBottomRightRadius: 27,
  },
  headerIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#D5F5E8',
    fontSize: 14,
    marginTop: 8,
  },
  content: {
    padding: 20,
    paddingBottom: 35,
  },
  mainCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
    alignItems: 'center',
    marginBottom: 27,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
  },
  mainIcon: {
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: '#E5F5EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainTitle: {
    color: '#263B35',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 13,
  },
  mainText: {
    color: '#789087',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 21,
  },
  addButton: {
    backgroundColor: '#269B78',
    borderRadius: 13,
    paddingVertical: 14,
    paddingHorizontal: 23,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    width: '100%',
  },
  disabledButton: {
    opacity: 0.6,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    marginLeft: 9,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#263B35',
    marginBottom: 13,
  },
  sectionDescription: {
    color: '#789087',
    fontSize: 13,
    marginTop: -6,
    marginBottom: 14,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 25,
    alignItems: 'center',
    marginBottom: 25,
  },
  emptyIcon: {
    width: 70,
    height: 70,
    borderRadius: 22,
    backgroundColor: '#E5F5EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyTitle: {
    color: '#263B35',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 13,
  },
  emptyText: {
    color: '#789087',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 7,
  },
  documentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  iconBox: {
    width: 47,
    height: 47,
    borderRadius: 13,
    backgroundColor: '#E5F5EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#263B35',
  },
  cardText: {
    fontSize: 12,
    color: '#789087',
    marginTop: 5,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 17,
  },
  openButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  openText: {
    color: '#269B78',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 5,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deleteText: {
    color: '#E05252',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 5,
  },
  typeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  typeTitle: {
    flex: 1,
    color: '#263B35',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 12,
  },
  tipCard: {
    backgroundColor: '#E5F5EF',
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
  },
  tip: {
    flex: 1,
    color: '#47665B',
    fontSize: 12,
    lineHeight: 19,
    marginLeft: 10,
  },
});
