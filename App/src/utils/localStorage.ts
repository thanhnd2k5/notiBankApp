import AsyncStorage from '@react-native-async-storage/async-storage';

export const removeAuthToken = async (): Promise<void> => {
    return AsyncStorage.removeItem('token');
}

export const setAuthToken = async (token: string): Promise<void> => {
    return AsyncStorage.setItem('token', token);
}

export const getAuthToken = async (): Promise<string | null> => {
    return AsyncStorage.getItem('token');
}

export const hasAuthToken = async (): Promise<boolean> => {
    return getAuthToken().then(token => !!token);
}

export const removeItem = async (): Promise<void> => {
    return AsyncStorage.removeItem('token');
}
