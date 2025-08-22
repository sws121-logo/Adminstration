import React, { createContext, useContext, useState, useEffect } from 'react';

interface Room {
  id: number;
  name: string;
  type: 'AC' | 'Non-AC';
  price: number;
  originalPrice: number;
  image: string;
  images: string[];
  amenities: string[];
  description: string;
  maxGuests: number;
  available: boolean;
}

interface PartyHall {
  id: number;
  name: string;
  capacity: number;
  price: number;
  image: string;
  amenities: string[];
  description: string;
}

interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  image: string;
  roomType: string;
  date: string;
  approved: boolean;
}

interface Booking {
  id: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  roomId?: number;
  hallId?: number;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  createdAt: string;
}

interface AdminContextType {
  rooms: Room[];
  partyHalls: PartyHall[];
  reviews: Review[];
  bookings: Booking[];
  updateRoom: (id: number, updates: Partial<Room>) => void;
  updatePartyHall: (id: number, updates: Partial<PartyHall>) => void;
  approveReview: (id: number) => void;
  deleteReview: (id: number) => void;
  updateBookingStatus: (id: number, status: Booking['status']) => void;
  updatePaymentStatus: (id: number, status: Booking['paymentStatus']) => void;
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => void;
  getSalesData: () => any[];
  getRevenueData: () => any[];
  getRatingData: () => any[];
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider');
  }
  return context;
};

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [rooms, setRooms] = useState<Room[]>([
    {
      id: 1,
      name: 'Deluxe AC Room',
      type: 'AC',
      price: 2500,
      originalPrice: 3000,
      image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg',
      images: [
        'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg',
        'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg',
        'https://images.pexels.com/photos/237371/pexels-photo-237371.jpeg'
      ],
      amenities: ['AC', 'WiFi', 'TV', 'Mini Fridge', 'Room Service'],
      description: 'Luxurious air-conditioned room with modern amenities and city view.',
      maxGuests: 2,
      available: true
    },
    {
      id: 2,
      name: 'Premium AC Suite',
      type: 'AC',
      price: 4500,
      originalPrice: 5500,
      image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg',
      images: [
        'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg',
        'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg',
        'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg'
      ],
      amenities: ['AC', 'WiFi', 'TV', 'Mini Bar', 'Balcony', 'Room Service'],
      description: 'Spacious suite with premium furnishing and panoramic views.',
      maxGuests: 4,
      available: true
    },
    {
      id: 3,
      name: 'Standard Non-AC Room',
      type: 'Non-AC',
      price: 1500,
      originalPrice: 2000,
      image: 'https://images.pexels.com/photos/237371/pexels-photo-237371.jpeg',
      images: [
        'https://images.pexels.com/photos/237371/pexels-photo-237371.jpeg',
        'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg',
        'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg'
      ],
      amenities: ['Fan', 'WiFi', 'TV', 'Room Service'],
      description: 'Comfortable room with natural ventilation and essential amenities.',
      maxGuests: 2,
      available: true
    },
    {
      id: 4,
      name: 'Deluxe Non-AC Room',
      type: 'Non-AC',
      price: 2000,
      originalPrice: 2500,
      image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg',
      images: [
        'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg',
        'https://images.pexels.com/photos/237371/pexels-photo-237371.jpeg',
        'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg'
      ],
      amenities: ['Fan', 'WiFi', 'TV', 'Mini Fridge', 'Room Service', 'Garden View'],
      description: 'Spacious non-AC room with garden view and premium comfort.',
      maxGuests: 3,
      available: true
    }
  ]);

  const [partyHalls, setPartyHalls] = useState<PartyHall[]>([
    {
      id: 1,
      name: 'Grand Ballroom',
      capacity: 200,
      price: 15000,
      image: 'https://images.pexels.com/photos/1058277/pexels-photo-1058277.jpeg',
      amenities: ['AC', 'Sound System', 'Lighting', 'Stage', 'Catering Setup'],
      description: 'Elegant ballroom perfect for weddings and large celebrations.'
    },
    {
      id: 2,
      name: 'Crystal Hall',
      capacity: 100,
      price: 8000,
      image: 'https://images.pexels.com/photos/587741/pexels-photo-587741.jpeg',
      amenities: ['AC', 'Sound System', 'Projector', 'Catering Setup'],
      description: 'Modern hall ideal for corporate events and medium gatherings.'
    },
    {
      id: 3,
      name: 'Garden Pavilion',
      capacity: 80,
      price: 6000,
      image: 'https://images.pexels.com/photos/1024248/pexels-photo-1024248.jpeg',
      amenities: ['Open Air', 'Sound System', 'Lighting', 'Garden Setting'],
      description: 'Beautiful outdoor pavilion for intimate celebrations and parties.'
    }
  ]);

  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 1,
      name: 'Sarah Johnson',
      rating: 5,
      comment: 'Absolutely amazing experience! The staff was incredibly friendly and the rooms were spotless.',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
      roomType: 'Premium AC Suite',
      date: '2024-01-15',
      approved: true
    },
    {
      id: 2,
      name: 'Michael Chen',
      rating: 4,
      comment: 'Great value for money. The non-AC room was comfortable and well-ventilated.',
      image: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg',
      roomType: 'Deluxe Non-AC Room',
      date: '2024-01-10',
      approved: true
    },
    {
      id: 3,
      name: 'Priya Sharma',
      rating: 5,
      comment: 'Perfect venue for our wedding reception. The Grand Ballroom was decorated beautifully.',
      image: 'https://images.pexels.com/photos/432059/pexels-photo-432059.jpeg',
      roomType: 'Grand Ballroom',
      date: '2024-01-08',
      approved: true
    },
    {
      id: 4,
      name: 'David Wilson',
      rating: 4,
      comment: 'Excellent location and facilities. The Crystal Hall was perfect for our corporate event.',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
      roomType: 'Crystal Hall',
      date: '2024-01-05',
      approved: false
    }
  ]);

  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: 1,
      customerName: 'John Doe',
      customerEmail: 'john@example.com',
      customerPhone: '+91 9876543210',
      roomId: 1,
      checkIn: '2024-01-20',
      checkOut: '2024-01-22',
      guests: 2,
      totalAmount: 5000,
      status: 'confirmed',
      paymentStatus: 'paid',
      createdAt: '2024-01-15T10:30:00Z'
    },
    {
      id: 2,
      customerName: 'Jane Smith',
      customerEmail: 'jane@example.com',
      customerPhone: '+91 9876543211',
      hallId: 1,
      checkIn: '2024-01-25',
      checkOut: '2024-01-25',
      guests: 150,
      totalAmount: 15000,
      status: 'pending',
      paymentStatus: 'pending',
      createdAt: '2024-01-16T14:20:00Z'
    },
    {
      id: 3,
      customerName: 'Bob Johnson',
      customerEmail: 'bob@example.com',
      customerPhone: '+91 9876543212',
      roomId: 2,
      checkIn: '2024-01-18',
      checkOut: '2024-01-20',
      guests: 3,
      totalAmount: 9000,
      status: 'completed',
      paymentStatus: 'paid',
      createdAt: '2024-01-12T09:15:00Z'
    }
  ]);

  const updateRoom = (id: number, updates: Partial<Room>) => {
    setRooms(prev => prev.map(room => 
      room.id === id ? { ...room, ...updates } : room
    ));
  };

  const updatePartyHall = (id: number, updates: Partial<PartyHall>) => {
    setPartyHalls(prev => prev.map(hall => 
      hall.id === id ? { ...hall, ...updates } : hall
    ));
  };

  const approveReview = (id: number) => {
    setReviews(prev => prev.map(review => 
      review.id === id ? { ...review, approved: true } : review
    ));
  };

  const deleteReview = (id: number) => {
    setReviews(prev => prev.filter(review => review.id !== id));
  };

  const updateBookingStatus = (id: number, status: Booking['status']) => {
    setBookings(prev => prev.map(booking => 
      booking.id === id ? { ...booking, status } : booking
    ));
  };

  const updatePaymentStatus = (id: number, status: Booking['paymentStatus']) => {
    setBookings(prev => prev.map(booking => 
      booking.id === id ? { ...booking, paymentStatus: status } : booking
    ));
  };

  const addBooking = (booking: Omit<Booking, 'id' | 'createdAt'>) => {
    const newBooking: Booking = {
      ...booking,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    setBookings(prev => [newBooking, ...prev]);
  };

  const getSalesData = () => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).reverse();

    return last7Days.map(date => ({
      date,
      rooms: Math.floor(Math.random() * 10) + 5,
      halls: Math.floor(Math.random() * 5) + 2,
      revenue: Math.floor(Math.random() * 50000) + 20000
    }));
  };

  const getRevenueData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    return months.map(month => ({
      month,
      revenue: Math.floor(Math.random() * 200000) + 100000,
      bookings: Math.floor(Math.random() * 100) + 50
    }));
  };

  const getRatingData = () => {
    return [
      { rating: 5, count: 45 },
      { rating: 4, count: 32 },
      { rating: 3, count: 12 },
      { rating: 2, count: 5 },
      { rating: 1, count: 2 }
    ];
  };

  return (
    <AdminContext.Provider value={{
      rooms,
      partyHalls,
      reviews,
      bookings,
      updateRoom,
      updatePartyHall,
      approveReview,
      deleteReview,
      updateBookingStatus,
      updatePaymentStatus,
      addBooking,
      getSalesData,
      getRevenueData,
      getRatingData
    }}>
      {children}
    </AdminContext.Provider>
  );
};