import { dashboardMock } from './dashboardMock';

export const handlers = [
  {
    method: 'GET',
    path: '/api/dashboard',
    resolver: () => dashboardMock,
  },
];
