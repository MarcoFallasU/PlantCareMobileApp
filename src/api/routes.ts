export const ROUTES = {
  USERS: {
    ALL:          "/users",
    BY_ID:        (id: string) => `/users/${id}`,
    CHECK_STREAK: (id: string) => `/users/${id}/check-streak`,
    WATER:        (id: string) => `/users/${id}/water`,
  },
  PLANTS: {
    ALL:     "/plants",
    BY_USER: (userId: string) => `/plants?userId=${userId}`,
    BY_ID:   (id: string) => `/plants/${id}`,
  },
} as const;