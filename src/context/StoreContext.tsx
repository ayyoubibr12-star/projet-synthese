
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Property, Booking, User } from '../types';
import { PROPERTIES } from '../data/properties';
import { apiRequest, TOKEN_STORAGE_KEY } from '../utils/api';

interface StoreContextType {
  user: User | null;
  properties: Property[];
  bookings: Booking[];
  favorites: number[];
  login: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => void;
  addProperty: (property: Omit<Property, 'id'>) => Promise<void>;
  bookProperty: (propertyId: number, startDate: string, endDate: string) => Promise<void>;
  toggleFavorite: (propertyId: number) => Promise<void>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [properties, setProperties] = useState<Property[]>(PROPERTIES);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_STORAGE_KEY));

  const [favorites, setFavorites] = useState<number[]>(() => {
    const savedFavorites = localStorage.getItem('favorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  const loadProperties = async () => {
    try {
      const response = await apiRequest<{ properties: Property[] }>('/properties');
      setProperties(response.properties);
    } catch {
      setProperties(PROPERTIES);
    }
  };

  const loadPrivateUserData = async (authToken: string) => {
    const [meResponse, bookingsResponse, favoritesResponse] = await Promise.all([
      apiRequest<{ user: User }>('/auth/me', {}, authToken),
      apiRequest<{ bookings: Booking[] }>('/bookings', {}, authToken),
      apiRequest<{ favorites: number[] }>('/favorites', {}, authToken),
    ]);

    setUser(meResponse.user);
    setBookings(bookingsResponse.bookings);
    setFavorites(favoritesResponse.favorites);
  };

  useEffect(() => {
    void loadProperties();
  }, []);

  useEffect(() => {
    if (!token) {
      setUser(null);
      setBookings([]);
      return;
    }

    const bootstrap = async () => {
      try {
        await loadPrivateUserData(token);
      } catch {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        setToken(null);
        setUser(null);
        setBookings([]);
      }
    };

    void bootstrap();
  }, [token]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const login = async (email: string, password: string, name?: string) => {
    const isRegister = Boolean(name && name.trim().length > 0);
    const endpoint = isRegister ? '/auth/register' : '/auth/login';

    const payload = isRegister
      ? { email, password, name: name?.trim() }
      : { email, password };

    const response = await apiRequest<{ token: string; user: User }>(endpoint, {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    localStorage.setItem(TOKEN_STORAGE_KEY, response.token);
    setToken(response.token);
    setUser(response.user);

    try {
      const [bookingsResponse, favoritesResponse] = await Promise.all([
        apiRequest<{ bookings: Booking[] }>('/bookings', {}, response.token),
        apiRequest<{ favorites: number[] }>('/favorites', {}, response.token),
      ]);

      setBookings(bookingsResponse.bookings);
      setFavorites(favoritesResponse.favorites);
    } catch {
      setBookings([]);
      setFavorites([]);
    }
  };

  const logout = () => {
    const currentToken = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (currentToken) {
      void apiRequest('/auth/logout', { method: 'POST' }, currentToken).catch(() => undefined);
    }

    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    setUser(null);
    setBookings([]);
    setFavorites([]);
  };

  const addProperty = async (property: Omit<Property, 'id'>) => {
    const currentToken = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!currentToken) {
      throw new Error('Vous devez etre connecte pour publier une annonce.');
    }

    const response = await apiRequest<{ property: Property }>(
      '/properties',
      {
        method: 'POST',
        body: JSON.stringify(property),
      },
      currentToken,
    );

    setProperties(prev => [response.property, ...prev]);
  };

  const bookProperty = async (propertyId: number, startDate: string, endDate: string) => {
    const currentToken = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!currentToken || !user) {
      throw new Error('Vous devez etre connecte pour reserver.');
    }

    const response = await apiRequest<{ booking: Booking }>(
      '/bookings',
      {
        method: 'POST',
        body: JSON.stringify({
          propertyId,
          startDate,
          endDate,
        }),
      },
      currentToken,
    );

    setBookings(prev => [response.booking, ...prev]);
  };

  const toggleFavorite = async (propertyId: number) => {
    const currentlyFavorite = favorites.includes(propertyId);
    const currentToken = localStorage.getItem(TOKEN_STORAGE_KEY);

    if (!currentToken || !user) {
      setFavorites(prev =>
        prev.includes(propertyId)
          ? prev.filter(id => id !== propertyId)
          : [...prev, propertyId],
      );
      return;
    }

    if (currentlyFavorite) {
      await apiRequest(`/favorites/${propertyId}`, { method: 'DELETE' }, currentToken);
      setFavorites(prev => prev.filter(id => id !== propertyId));
      return;
    }

    await apiRequest(`/favorites/${propertyId}`, { method: 'POST' }, currentToken);
    setFavorites(prev => [...prev, propertyId]);
  };

  return (
    <StoreContext.Provider value={{ 
      user, 
      properties, 
      bookings, 
      favorites, 
      login, 
      logout, 
      addProperty, 
      bookProperty, 
      toggleFavorite 
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
