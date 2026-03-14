import path from 'path';

export const BASE_URL = process.env.BASE_URL || 'https://demoblaze.com';
export const TEST_USERNAME = process.env.TEST_USERNAME || 'testuser_demoblaze';
export const TEST_PASSWORD = process.env.TEST_PASSWORD || 'TestPass123!';
export const STORAGE_STATE = path.join(process.cwd(), 'storageState.json');

export const purchaseData = {
    name: 'Test User',
    country: 'USA',
    city: 'New York',
    creditCard: '1234567890123456',
    month: '12',
    year: '2025',
};
