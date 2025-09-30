import { apiAxios } from './rootApi';

export const notificationApi = {
  createNotification: async (notificationData: any) => {
    const response = await apiAxios({
      method: 'POST',
      url: '/user/notifications',
      data: notificationData
    })
    return response.data;
  },
  
  getNotifications: async (params?: any) => {
    const response = await apiAxios({
      method: 'GET',
      url: '/user/notifications',
      params
    })
    return response.data;
  },
  
  getNotificationById: async (id: string) => {
    const response = await apiAxios({
      method: 'GET',
      url: `/user/notifications/${id}`
    })
    return response.data;
  },
  
  updateNotification: async (id: string, data: any) => {
    const response = await apiAxios({
      method: 'PUT',
      url: `/user/notifications/${id}`,
      data
    })
    return response.data;
  },
  
  deleteNotification: async (id: string) => {
    const response = await apiAxios({
      method: 'DELETE',
      url: `/user/notifications/${id}`
    })
    return response.data;
  }
}; 