import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';

import Header from '../../components/common/Header';
import AppInput from '../../components/common/AppInput';
import FAQItem from '../../components/helpcenter/FAQItem';
import ContactItem from '../../components/helpcenter/ContactItem';

import Search from '../../assets/icons/Search.svg';

import styles from './Styles';
import { SafeAreaView } from 'react-native-safe-area-context';

import Facebook from '../../assets/svg/Facebook.svg';
import Instagram from '../../assets/svg/Instagram.svg';
import Whatsapp from '../../assets/svg/Whatsapp.svg';
import Website from '../../assets/svg/Website.svg';
import CustomerSupport from '../../assets/svg/CustomerSupport.svg';
import { ms } from 'react-native-size-matters';
import { Colors } from '../../constants/GloablStyle';
const faqData = [
  {
    id: '1',
    question: 'How do I book a doctor appointment?',
    answer:
      'Go to the Doctors section, choose your preferred doctor, select an available date and time, and confirm your appointment.',
  },
  {
    id: '2',
    question: 'Can I cancel or reschedule my appointment?',
    answer:
      'Yes. Open My Appointments, select the appointment you want to change, and tap Cancel or Reschedule.',
  },
  {
    id: '3',
    question: 'How can I view my upcoming appointments?',
    answer:
      'Navigate to the My Appointments screen to see all your upcoming and past appointments.',
  },
  {
    id: '4',
    question: 'Do I need to create an account to book an appointment?',
    answer:
      'Yes. Creating an account allows you to manage appointments, access your profile, and receive appointment reminders.',
  },
  {
    id: '5',
    question: 'How will I know if my appointment is confirmed?',
    answer:
      'You will receive a confirmation notification and the appointment will appear in your My Appointments section.',
  },
  {
    id: '6',
    question: 'Can I book appointments for my family members?',
    answer:
      'Yes. You can add family members to your profile and schedule appointments on their behalf.',
  },
  {
    id: '7',
    question: 'What should I bring to my appointment?',
    answer:
      'Please bring a valid ID, your insurance card (if applicable), previous medical records, and any prescribed medications.',
  },
  {
    id: '8',
    question: 'How do I update my personal information?',
    answer:
      'Go to Profile > Edit Profile to update your name, phone number, email address, or other personal details.',
  },
  {
    id: '9',
    question: 'Can I consult with a doctor online?',
    answer:
      'Yes, if the doctor offers teleconsultation, you can book an online appointment directly through the app.',
  },
  {
    id: '10',
    question: 'How do I contact customer support?',
    answer:
      'Visit the Help Center or Contact Support section in the app to chat with our support team or send us an email.',
  },
];

export default function HelpCenterScreen() {
  const [activeTab, setActiveTab] = useState('faq');
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Popular Topic');

  const filteredFAQ = faqData.filter(item =>
    item.question.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.container}>
        <Header
          title="Help Center"
          vectorColor={Colors.White}
          color={{ color: Colors.White }}
        />
        <Text style={styles.subtitle}>How Can We Help You?</Text>
        <AppInput
          placeholder="Search..."
          value={search}
          onChangeText={setSearch}
          leftIcon={<Search />}
          inputStyle={{ backgroundColor: Colors.White }}
        />
      </View>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'faq' && styles.activeTab]}
          onPress={() => setActiveTab('faq')}
        >
          <Text
            style={[styles.tabText, activeTab === 'faq' && styles.activeText]}
          >
            FAQ
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'contact' && styles.activeTab]}
          onPress={() => setActiveTab('contact')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'contact' && styles.activeText,
            ]}
          >
            Contact Us
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'faq' ? (
        <View style={{ flex: 1, paddingHorizontal: ms(15) }}>
          <View style={styles.categoryContainer}>
            <TouchableOpacity
              style={[
                styles.categoryTab,
                activeCategory === 'Popular Topic' && styles.activeCategoryTab,
              ]}
              onPress={() => setActiveCategory('Popular Topic')}
            >
              <Text
                style={[
                  styles.categoryText,
                  activeCategory === 'Popular Topic' &&
                    styles.activeCategoryText,
                ]}
              >
                Popular Topic
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.categoryTab,
                activeCategory === 'General' && styles.activeCategoryTab,
              ]}
              onPress={() => setActiveCategory('General')}
            >
              <Text
                style={[
                  styles.categoryText,
                  activeCategory === 'General' && styles.activeCategoryText,
                ]}
              >
                General
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.categoryTab,
                activeCategory === 'Services' && styles.activeCategoryTab,
              ]}
              onPress={() => setActiveCategory('Services')}
            >
              <Text
                style={[
                  styles.categoryText,
                  activeCategory === 'Services' && styles.activeCategoryText,
                ]}
              >
                Services
              </Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={filteredFAQ}
            keyExtractor={item => item.id}
            renderItem={({ item }) => <FAQItem item={item} />}
            showsVerticalScrollIndicator={false}
          />
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <ContactItem title={'Customer Service'} icon={CustomerSupport} />
          <ContactItem title={'Website'} icon={Website} />
          <ContactItem title={'Whatsapp'} icon={Whatsapp} />
          <ContactItem title={'Facebook'} icon={Facebook} />
          <ContactItem title={'Instagram'} icon={Instagram} />
        </View>
      )}
    </SafeAreaView>
  );
}
