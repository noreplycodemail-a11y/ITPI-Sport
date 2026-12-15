import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_REGISTRATIONS, INITIAL_ENQUIRIES } from '../data/adminMockData';

const RegistrationsContext = createContext();

export function RegistrationsProvider({ children }) {
  const [registrations, setRegistrations] = useState(() => {
    try {
      const cached = localStorage.getItem('itpi_registrations_store');
      return cached ? JSON.parse(cached) : INITIAL_REGISTRATIONS;
    } catch (e) {
      return INITIAL_REGISTRATIONS;
    }
  });

  const [enquiries, setEnquiries] = useState(() => {
    try {
      const cached = localStorage.getItem('itpi_enquiries_store');
      return cached ? JSON.parse(cached) : INITIAL_ENQUIRIES;
    } catch (e) {
      return INITIAL_ENQUIRIES;
    }
  });

  // Local storage persistence
  useEffect(() => {
    try {
      localStorage.setItem('itpi_registrations_store', JSON.stringify(registrations));
    } catch (e) {}
  }, [registrations]);

  useEffect(() => {
    try {
      localStorage.setItem('itpi_enquiries_store', JSON.stringify(enquiries));
    } catch (e) {}
  }, [enquiries]);

  // Registrations operations
  const updateStatus = (id, newStatus, notes = '') => {
    setRegistrations(prev =>
      prev.map(reg => {
        if (reg.id === id) {
          return {
            ...reg,
            status: newStatus,
            notes: notes || reg.notes
          };
        }
        return reg;
      })
    );
  };

  const addRegistration = (newRecord) => {
    const id = `REG-2027-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const record = {
      ...newRecord,
      id,
      submissionDate: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: 'Pending',
    };
    setRegistrations(prev => [record, ...prev]);
    return id;
  };

  const deleteRegistration = (id) => {
    setRegistrations(prev => prev.filter(reg => reg.id !== id));
  };

  // Enquiries operations
  const addEnquiry = (enquiryData) => {
    const randomTicket = `ITPI-TKT-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newEnquiry = {
      id: `ENQ-${Date.now()}`,
      ticketNo: enquiryData.ticketNo || randomTicket,
      fullName: (enquiryData.fullName || '').trim(),
      email: (enquiryData.email || '').trim(),
      phone: (enquiryData.phone || '').trim(),
      queryTopic: enquiryData.queryTopic || 'General Inquiry',
      message: (enquiryData.message || '').trim(),
      status: enquiryData.status || 'Pending',
      date: enquiryData.date || dateStr
    };

    setEnquiries(prev => [newEnquiry, ...prev]);
    return newEnquiry;
  };

  const updateEnquiryStatus = (id, status) => {
    setEnquiries(prev =>
      prev.map(enq => (enq.id === id || enq.ticketNo === id) ? { ...enq, status } : enq)
    );
  };

  const deleteEnquiry = (id) => {
    setEnquiries(prev => prev.filter(enq => enq.id !== id && enq.ticketNo !== id));
  };

  // Helper stats
  const chaptersList = registrations.filter(r => r.type === 'chapter');
  const individualsList = registrations.filter(r => r.type === 'individual');

  const stats = {
    total: registrations.length,
    chapters: chaptersList.length,
    pendingChapters: chaptersList.filter(r => r.status === 'Pending').length,
    approvedChapters: chaptersList.filter(r => r.status === 'Approved').length,
    rejectedChapters: chaptersList.filter(r => r.status === 'Rejected').length,

    individuals: individualsList.length,
    pendingIndividuals: individualsList.filter(r => r.status === 'Pending').length,
    approvedIndividuals: individualsList.filter(r => r.status === 'Approved').length,
    rejectedIndividuals: individualsList.filter(r => r.status === 'Rejected').length,
    playingAthletes: individualsList.filter(r => r.participationRole === 'playing').length,
    nonPlayingDelegates: individualsList.filter(r => r.participationRole === 'delegate').length,

    approved: registrations.filter(r => r.status === 'Approved').length,
    pending: registrations.filter(r => r.status === 'Pending').length,
    rejected: registrations.filter(r => r.status === 'Rejected').length,
    totalAthletes: registrations.reduce((sum, r) => sum + (parseInt(r.squadSize) || 1), 0),
    totalEnquiries: enquiries.length,
    pendingEnquiries: enquiries.filter(e => e.status === 'Pending').length,
    resolvedEnquiries: enquiries.filter(e => e.status === 'Resolved').length,
  };

  return (
    <RegistrationsContext.Provider
      value={{
        registrations,
        enquiries,
        stats,
        updateStatus,
        addRegistration,
        deleteRegistration,
        addEnquiry,
        updateEnquiryStatus,
        deleteEnquiry
      }}
    >
      {children}
    </RegistrationsContext.Provider>
  );
}

export function useRegistrations() {
  const context = useContext(RegistrationsContext);
  if (!context) {
    throw new Error('useRegistrations must be used within a RegistrationsProvider');
  }
  return context;
}
