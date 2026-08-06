import { SectionList, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/common/Header';
import NotificationCard from '../../components/notification/NotificationCard';
import { FONTS } from '../../constants/Fonts';
import { Colors, FontSizes } from '../../constants/GloablStyle';
export default function NofiticationScreen() {
  const Data = [
    {
      id: 'n1',
      title: 'Scheduled Appointment',
      message:
        'Your appointment with Dr. Olivia Turner is scheduled for tomorrow at 10:00 AM.',
      type: 'appointment',
      createdAt: '2026-08-06T11:44:00+05:30',
      isRead: true,
    },
    {
      id: 'n1',
      title: 'Scheduled Appointment',
      message:
        'Your appointment with Dr. Olivia Turner is scheduled for tomorrow at 10:00 AM.',
      type: 'appointment',
      createdAt: '2026-08-05T11:44:00+05:30',
      isRead: false,
    },
    {
      id: 'n2',
      title: 'Schedule Changed',
      message:
        'Your appointment with Dr. Emma Wilson has been rescheduled to 3:00 PM.',
      type: 'appointment',
      createdAt: '2026-07-29T11:16:00+05:30',
      isRead: false,
    },
    {
      id: 'n3',
      title: 'Medical Notes',
      message:
        'Dr. Michael Brown has added new medical notes after your consultation.',
      type: 'notes',
      createdAt: '2026-07-29T09:46:00+05:30',
      isRead: true,
    },
    {
      id: 'n4',
      title: 'Prescription Ready',
      message:
        'Your prescription is now available. You can view or download it.',
      type: 'prescription',
      createdAt: '2026-07-28T16:20:00+05:30',
      isRead: false,
    },
    {
      id: 'n5',
      title: 'Payment Successful',
      message:
        'Your payment for the appointment with Dr. Olivia Turner was successful.',
      type: 'payment',
      createdAt: '2026-07-28T08:30:00+05:30',
      isRead: true,
    },
    {
      id: 'n6',
      title: 'Appointment Reminder',
      message: 'Reminder: Your appointment starts in 30 minutes.',
      type: 'reminder',
      createdAt: '2026-07-27T15:30:00+05:30',
      isRead: false,
    },
    {
      id: 'n7',
      title: 'Medical History Updated',
      message: 'Your medical history has been updated successfully.',
      type: 'history',
      createdAt: '2026-07-26T11:20:00+05:30',
      isRead: true,
    },
    {
      id: 'n8',
      title: "Doctor's Message",
      message:
        'Dr. Sophia Clark sent you a follow-up message regarding your treatment.',
      type: 'message',
      createdAt: '2026-07-25T18:40:00+05:30',
      isRead: false,
    },
  ];
  const getSectionTitle = createdAt => {
    const notificationsDate = new Date(createdAt);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (notificationsDate.toDateString() === today.toDateString()) {
      return 'Today';
    }

    if (notificationsDate.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    }
    return notificationsDate.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
    });
  };

  const groupedData = Data.reduce((acc, notification) => {
    const title = getSectionTitle(notification.createdAt);
    const section = acc.find(item => item.title === title);

    if (section) {
      section.data.push(notification);
    } else {
      acc.push({
        title,
        data: [notification],
      });
    }
    return acc;
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <Header title={'Notification'} />

        <SectionList
          sections={groupedData}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <NotificationCard notification={item} />}
          renderSectionHeader={({ section }) => (
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleContainer}>
                <Text style={styles.sectionTitle}>{section.title}</Text>
              </View>
              {section.title === 'Today' && (
                <Text style={styles.markAll}>Mark all</Text>
              )}
            </View>
          )}
          contentContainerStyle={{
            paddingBottom: 70,
          }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: Colors.Background,
  },

  sectionTitleContainer: {
    alignSelf: 'flex-start',
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: Colors.Primary_Light,
    borderRadius: 30,
    marginVertical: 12,
  },

  sectionTitle: {
    fontFamily: FONTS.REGULAR,
    fontSize: FontSizes.Body,
    color: Colors.Primary,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    marginHorizontal: 30,
  },

  markAll: {
    fontFamily: FONTS.SEMIBOLD,
    fontSize: FontSizes.Small,
    color: Colors.Primary,
  },
});
