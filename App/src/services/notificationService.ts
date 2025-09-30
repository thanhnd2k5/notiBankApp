import { DeviceEventEmitter, NativeModules } from 'react-native';
import { notificationApi } from './notificationApi';

interface NotificationData {
  packageName: string;
  title: string;
  text: string;
  postTime: number;
  bankName: string;
}

class NotificationService {
  constructor() {
    this.setupListener();
  }

  setupListener() {
    DeviceEventEmitter.addListener('onNotificationReceived', (notificationData: NotificationData) => {
      this.processNotification(notificationData);
    });
  }

  async processNotification(data: NotificationData) {
    try {
      console.log('Received notification from Android:', data);
      
      // Gửi raw data về backend để backend xử lý
      const result = await notificationApi.createNotification({
        package_name: data.packageName,
        title: data.title,
        body: data.text,
        bank_name: data.bankName,
        raw_data: data
      });
      
      console.log('Notification sent to backend successfully:', result);
    } catch (error) {
      console.error('Error sending notification to backend:', error);
    }
  }

  // Method để test từ React Native
  testNotification() {
    const testData: NotificationData = {
      packageName: 'com.vietcombank.mobile',
      title: 'Vietcombank',
      text: 'TK 123456789 +1,000,000 VND. SD: 5,000,000 VND',
      postTime: Date.now(),
      bankName: 'Vietcombank'
    };
    
    this.processNotification(testData);
  }
}

export const notificationService = new NotificationService(); 