import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Theme Management
  const [theme, setTheme] = useState('dark');
  
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.backgroundColor = '#090d16';
      root.style.color = '#f3f4f6';
    } else {
      root.classList.remove('dark');
      root.style.backgroundColor = '#f9fafb';
      root.style.color = '#111827';
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // SOS emergency state
  const [sosState, setSosState] = useState({
    isActive: false,
    countdown: 5,
    ambulanceType: 'Cardiac Ambulance',
    status: 'Idle', // Idle -> Dispatching -> EnRoute -> Arrived
    eta: 'Calculating...',
    bookingId: null
  });

  // User details
  const [user, setUser] = useState({
    name: 'Sarah Connor',
    email: 'sarah.connor@sky.net',
    phone: '+1 (555) 019-2834',
    bloodGroup: 'O-Negative',
    age: 38,
    medicalId: 'MS-90823-A',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    allergies: ['Penicillin', 'Peanuts'],
    chronicDiseases: ['Mild Hypertension'],
    vaccinations: [
      { name: 'COVID-19 (Pfizer Bivalent)', date: '2025-11-12', status: 'Completed' },
      { name: 'Influenza Annual', date: '2025-09-05', status: 'Completed' },
      { name: 'Tetanus Booster', date: '2022-04-18', status: 'Completed' }
    ]
  });

  // Family Members
  const [familyMembers, setFamilyMembers] = useState([
    { id: '1', name: 'John Connor', relation: 'Son', age: 15, bloodGroup: 'O-Negative', medicalId: 'MS-90824-B', allergies: ['None'], chronicDiseases: ['None'], vaccinations: [{ name: 'MMR Vaccine', date: '2016-04-12', status: 'Completed' }, { name: 'DPT Vaccine', date: '2019-08-15', status: 'Completed' }] },
    { id: '2', name: 'Mary Connor', relation: 'Mother (Elder)', age: 72, bloodGroup: 'A-Positive', medicalId: 'MS-80123-C', allergies: ['Sulfa Drugs'], chronicDiseases: ['Diabetes Type 2', 'Osteoarthritis'], vaccinations: [{ name: 'Pneumococcal', date: '2024-10-02', status: 'Completed' }, { name: 'Shingles', date: '2023-05-14', status: 'Completed' }] }
  ]);

  // Vitals log for elder care (Mary Connor)
  const [vitalsHistory, setVitalsHistory] = useState([
    { date: 'June 1', heartRate: 72, bloodPressure: '128/82', oxygen: 98, temp: 98.4 },
    { date: 'June 2', heartRate: 75, bloodPressure: '130/84', oxygen: 97, temp: 98.6 },
    { date: 'June 3', heartRate: 71, bloodPressure: '125/80', oxygen: 99, temp: 98.2 },
    { date: 'June 4', heartRate: 80, bloodPressure: '135/88', oxygen: 96, temp: 99.0 },
    { date: 'June 5', heartRate: 74, bloodPressure: '127/81', oxygen: 98, temp: 98.5 },
    { date: 'June 6', heartRate: 73, bloodPressure: '129/83', oxygen: 98, temp: 98.4 },
    { date: 'June 7', heartRate: 76, bloodPressure: '126/82', oxygen: 99, temp: 98.3 }
  ]);

  // Elder Care Reminders
  const [reminders, setReminders] = useState([
    { id: 1, member: 'Mary Connor', medicine: 'Metformin 500mg', time: '08:00 AM', taken: true },
    { id: 2, member: 'Mary Connor', medicine: 'Atorvastatin 20mg', time: '09:00 PM', taken: false },
    { id: 3, member: 'Sarah Connor', medicine: 'Multivitamin', time: '12:00 PM', taken: true },
    { id: 4, member: 'Mary Connor', medicine: 'Glucosamine Supplement', time: '01:00 PM', taken: false }
  ]);

  // Notifications
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Appointment Confirmed', desc: 'Your consultation with Dr. Robert Chen is booked.', time: '10 mins ago', read: false },
    { id: 2, title: 'Medicine Order Dispatched', desc: 'Order #MS-ORD-882 is out for delivery.', time: '1 hour ago', read: true },
    { id: 3, title: 'Lab Report Ready', desc: 'Your Lipid Profile test report has been uploaded.', time: '1 day ago', read: true }
  ]);

  // Cart Management
  const [cart, setCart] = useState([]);

  // Active Appointments
  const [appointments, setAppointments] = useState([
    {
      id: 'apt-1',
      doctorId: 'doc-1',
      doctorName: 'Dr. Robert Chen',
      specialty: 'Cardiologist',
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=150',
      date: '2026-06-10',
      time: '10:30 AM',
      mode: 'Video',
      status: 'Confirmed',
      fee: 150
    },
    {
      id: 'apt-2',
      doctorId: 'doc-3',
      doctorName: 'Dr. Elena Rostova',
      specialty: 'Neurologist',
      avatar: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=150',
      date: '2026-06-15',
      time: '02:00 PM',
      mode: 'In-Clinic',
      status: 'Confirmed',
      fee: 180
    }
  ]);

  // Active Medicine Delivery Orders
  const [orders, setOrders] = useState([
    {
      id: 'MS-ORD-882',
      date: '2026-06-07',
      items: [
        { name: 'Lipitor 20mg', quantity: 2, price: 45.0 },
        { name: 'Panadol Extra', quantity: 1, price: 12.5 }
      ],
      total: 102.5,
      status: 'Out for Delivery',
      deliveryType: 'Standard',
      eta: '8 mins'
    }
  ]);

  // Active Ambulance Bookings
  const [ambulanceBookings, setAmbulanceBookings] = useState([]);

  // Diagnostic Lab Bookings
  const [labBookings, setLabBookings] = useState([
    {
      id: 'lab-1',
      packageName: 'Comprehensive Full Body Checkup',
      date: '2026-06-09',
      timeSlot: '08:00 AM - 10:00 AM',
      sampleType: 'Blood & Urine',
      status: 'Scheduled (Home Collection)'
    }
  ]);

  // Insurance Policies & Claims
  const [insuranceClaims, setInsuranceClaims] = useState([
    {
      id: 'CLM-0988',
      policyNumber: 'BS-9098-ALPHA',
      provider: 'Blue Shield Healthcare',
      patient: 'Sarah Connor',
      treatment: 'Cardiac Consultation & ECG',
      amount: 450,
      submittedDate: '2026-05-28',
      status: 'Approved'
    },
    {
      id: 'CLM-1204',
      policyNumber: 'BS-9098-ALPHA',
      provider: 'Blue Shield Healthcare',
      patient: 'Mary Connor',
      treatment: 'Physiotherapy Sessions',
      amount: 600,
      submittedDate: '2026-06-04',
      status: 'In Review'
    }
  ]);

  // Electronic Health Records (EHR)
  const [healthRecords, setHealthRecords] = useState([
    { id: 'rec-1', title: 'Lipid Profile Report', category: 'Lab Report', date: '2026-06-05', doctor: 'Dr. Robert Chen', fileUrl: '#', notes: 'Cholesterol values slightly elevated. Recommended diet changes.' },
    { id: 'rec-2', title: 'Cardiology Visit Summary', category: 'Consultation', date: '2026-06-01', doctor: 'Dr. Robert Chen', fileUrl: '#', notes: 'ECG normal. Keep blood pressure log.' },
    { id: 'rec-3', title: 'MRI Brain Scan', category: 'Radiology', date: '2026-04-12', doctor: 'Dr. Elena Rostova', fileUrl: '#', notes: 'No signs of neurological damage.' }
  ]);

  // Static Data lists
  const doctorsList = [
    { id: 'doc-1', name: 'Dr. Robert Chen', specialty: 'Cardiologist', hospital: 'Metro Heart Institute', experience: 14, rating: 4.9, fee: 150, languages: ['English', 'Mandarin'], avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300', slots: ['09:00 AM', '10:30 AM', '02:00 PM', '04:30 PM'], reviews: 142, bio: 'Dr. Chen specializes in non-invasive cardiology and preventative heart care. Educated at Johns Hopkins University.' },
    { id: 'doc-2', name: 'Dr. Alisha Patel', specialty: 'Pediatrician', hospital: 'St. Jude Children Hospital', experience: 9, rating: 4.8, fee: 110, languages: ['English', 'Hindi', 'Gujarati'], avatar: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=300', slots: ['10:00 AM', '11:30 AM', '03:00 PM', '05:00 PM'], reviews: 98, bio: 'A friendly and energetic pediatrician dedicated to promoting health and well-being in children from birth to adolescence.' },
    { id: 'doc-3', name: 'Dr. Elena Rostova', specialty: 'Neurologist', hospital: 'Neuroscience Center of Excellence', experience: 18, rating: 4.9, fee: 180, languages: ['English', 'Russian'], avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300', slots: ['09:30 AM', '11:00 AM', '02:00 PM', '03:30 PM'], reviews: 210, bio: 'Dr. Rostova specializes in epilepsy, migraines, and cognitive disorders. Over 18 years of clinical experience.' },
    { id: 'doc-4', name: 'Dr. Marcus Vance', specialty: 'General Physician', hospital: 'City Care Hospital', experience: 12, rating: 4.7, fee: 90, languages: ['English', 'Spanish'], avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300', slots: ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '03:00 PM'], reviews: 320, bio: 'Your trusted family physician for primary healthcare concerns, wellness advice, and routine health checks.' },
    { id: 'doc-5', name: 'Dr. Sarah Jenkins', specialty: 'Dermatologist', hospital: 'Aura Skin Clinic', experience: 8, rating: 4.6, fee: 125, languages: ['English'], avatar: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&q=80&w=300', slots: ['11:00 AM', '01:30 PM', '04:00 PM', '05:30 PM'], reviews: 76, bio: 'Specialist in skin conditions, hair loss, and cosmetic dermatology. Emphasizes patient comfort and custom regimens.' },
    { id: 'doc-6', name: 'Dr. Kenji Tanaka', specialty: 'Orthopedic Surgeon', hospital: 'Joint and Bone Institute', experience: 15, rating: 4.9, fee: 160, languages: ['English', 'Japanese'], avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300', slots: ['10:00 AM', '02:30 PM', '03:45 PM', '06:00 PM'], reviews: 180, bio: 'Dr. Tanaka is a leading expert in sports medicine, arthroscopy, and minimally invasive joint replacement surgeries.' }
  ];

  const medicinesList = [
    { id: 'med-1', name: 'Lipitor 20mg', category: 'Chronic Care', description: 'Lowers cholesterol and triglycerides levels in the blood.', price: 45.0, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=150', requiresPrescription: true, time: '10 mins' },
    { id: 'med-2', name: 'Panadol Extra', category: 'Pain Relief', description: 'Pain reliever and fever reducer containing paracetamol and caffeine.', price: 12.5, image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=150', requiresPrescription: false, time: '10 mins' },
    { id: 'med-3', name: 'Amoxicillin 500mg', category: 'Emergency', description: 'Antibiotic used to treat a wide variety of bacterial infections.', price: 28.0, image: 'https://images.unsplash.com/photo-1607619056574-7b8d304f3c6f?auto=format&fit=crop&q=80&w=150', requiresPrescription: true, time: '10 mins' },
    { id: 'med-4', name: 'Baby Hugs Gentle Lotion', category: 'Baby Care', description: 'Hypoallergenic skin care lotion for sensitive baby skin.', price: 18.2, image: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&q=80&w=150', requiresPrescription: false, time: '12 mins' },
    { id: 'med-5', name: 'Organic Whey Protein', category: 'Wellness', description: 'Premium isolate protein powder for muscles & overall wellness.', price: 54.9, image: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&q=80&w=150', requiresPrescription: false, time: '15 mins' },
    { id: 'med-6', name: 'Metformin 500mg', category: 'Chronic Care', description: 'Oral diabetes medicine that helps control blood sugar levels.', price: 22.0, image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=150', requiresPrescription: true, time: '10 mins' },
    { id: 'med-7', name: 'Ventolin Inhaler', category: 'Emergency', description: 'Provides fast relief from asthma symptoms and bronchospasms.', price: 35.0, image: 'https://images.unsplash.com/photo-1628771065518-0d82f1118187?auto=format&fit=crop&q=80&w=150', requiresPrescription: true, time: '10 mins' },
    { id: 'med-8', name: 'Advil Ibuprofen 200mg', category: 'Pain Relief', description: 'Nonsteroidal anti-inflammatory drug to relieve minor aches and pains.', price: 14.0, image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?auto=format&fit=crop&q=80&w=150', requiresPrescription: false, time: '10 mins' }
  ];

  const pharmaciesList = [
    { id: 'phm-1', name: 'Aura Premium Pharmacy', distance: '0.8 km', rating: 4.8, address: '142 Grand Avenue, Downtown', phone: '+1 (555) 304-9811', certified: true },
    { id: 'phm-2', name: 'Lifeline Wellness Meds', distance: '1.5 km', rating: 4.6, address: '488 Broadway Blvd', phone: '+1 (555) 891-2322', certified: true },
    { id: 'phm-3', name: 'Metro Health Pharmacy', distance: '3.1 km', rating: 4.3, address: '12 Metro Health Annex, Plaza East', phone: '+1 (555) 455-0988', certified: false }
  ];

  const labPackagesList = [
    { id: 'lab-pkg-1', name: 'Comprehensive Full Body Checkup', price: 149, testsCount: 78, time: '12 hours', included: ['Lipid Profile', 'Kidney Function Test', 'Liver Function Test', 'Thyroid Profile', 'Complete Hemogram', 'HbA1c', 'Vitamin D3 & B12'] },
    { id: 'lab-pkg-2', name: 'Active Heart Assessment', price: 99, testsCount: 15, time: '24 hours', included: ['Lipid Profile', 'Apolipoproteins', 'High Sensitivity CRP', 'Homocysteine', 'ECG (Visual Report)'] },
    { id: 'lab-pkg-3', name: 'Senior Citizen Health Screen (Female)', price: 129, testsCount: 65, time: '12 hours', included: ['Arthritis Screen', 'Liver & Kidney Panel', 'Bone Vitals (Calcium/Phosphate)', 'Hemoglobin Profile', 'Urine Routine'] },
    { id: 'lab-pkg-4', name: 'Basic Fitness Profile', price: 49, testsCount: 22, time: '8 hours', included: ['Blood Sugar Fasting', 'Complete Blood Count', 'Kidney Vitals', 'Cholesterol Test'] }
  ];

  // Helper function to add alert
  const addNotification = (title, desc) => {
    const newAlert = {
      id: Date.now(),
      title,
      desc,
      time: 'Just now',
      read: false
    };
    setNotifications(prev => [newAlert, ...prev]);
  };

  // Cart operations
  const addToCart = (medicine) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === medicine.id);
      if (existing) {
        return prev.map(item => item.id === medicine.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...medicine, quantity: 1 }];
    });
    addNotification('Added to Cart', `${medicine.name} has been added to your shopping cart.`);
  };

  const updateCartQuantity = (id, quantity) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(item => item.id !== id));
      addNotification('Removed from Cart', `Item removed from your shopping cart.`);
    } else {
      setCart(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  // Appointment operations
  const bookAppointment = (appointmentData) => {
    const doctor = doctorsList.find(d => d.id === appointmentData.doctorId);
    const newApt = {
      id: `apt-${Date.now()}`,
      doctorId: appointmentData.doctorId,
      doctorName: doctor ? doctor.name : 'Unknown Doctor',
      specialty: doctor ? doctor.specialty : 'General Practitioner',
      avatar: doctor ? doctor.avatar : 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=150',
      date: appointmentData.date,
      time: appointmentData.time,
      mode: appointmentData.mode, // Video, Voice, Chat, In-Clinic
      status: 'Confirmed',
      fee: doctor ? doctor.fee : 100,
      patientName: appointmentData.patientName || user.name
    };

    setAppointments(prev => [newApt, ...prev]);
    addNotification(
      'Appointment Confirmed', 
      `Your consultation with ${newApt.doctorName} is booked for ${newApt.date} at ${newApt.time}.`
    );
    return newApt;
  };

  // Medicine Checkout operations
  const checkoutMedicines = (deliveryType = 'Standard') => {
    if (cart.length === 0) return null;
    const totalCost = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const orderId = `MS-ORD-${Math.floor(100 + Math.random() * 900)}`;
    const newOrder = {
      id: orderId,
      date: new Date().toISOString().split('T')[0],
      items: [...cart],
      total: parseFloat(totalCost.toFixed(2)),
      status: deliveryType === 'Emergency' ? 'Preparing (SOS Dispatch)' : 'Preparing',
      deliveryType,
      eta: deliveryType === 'Emergency' ? '10 mins' : '25 mins'
    };

    setOrders(prev => [newOrder, ...prev]);
    addNotification(
      deliveryType === 'Emergency' ? '🚀 SOS Medicine Dispatched!' : 'Medicine Order Placed', 
      `Order ${orderId} has been submitted successfully.`
    );
    clearCart();
    return newOrder;
  };

  // SOS button dispatcher
  const triggerEmergencySOS = (ambulanceType) => {
    const bookingId = `AMB-${Math.floor(1000 + Math.random() * 9000)}`;
    setSosState({
      isActive: true,
      countdown: 0,
      ambulanceType,
      status: 'Dispatching',
      eta: '5-7 mins',
      bookingId
    });

    const newAmb = {
      id: bookingId,
      ambulanceType,
      status: 'Dispatched',
      eta: '5 mins',
      driverName: 'Officer Marcus Flint',
      phone: '+1 (555) 911-3042',
      vitalsTransmitting: true
    };

    setAmbulanceBookings(prev => [newAmb, ...prev]);
    addNotification(
      '🚨 EMERGENCY SOS SIGNALS SENT',
      `${ambulanceType} has been dispatched immediately. Live telemetry tracking enabled.`
    );
  };

  // Manual Ambulance Request Form
  const bookAmbulance = (ambulanceType, pickupLocation) => {
    const bookingId = `AMB-${Math.floor(1000 + Math.random() * 9000)}`;
    const newAmb = {
      id: bookingId,
      ambulanceType,
      status: 'Dispatched',
      eta: '9 mins',
      pickupLocation,
      driverName: 'Officer Daniel Kane',
      phone: '+1 (555) 911-4402',
      vitalsTransmitting: false
    };
    setAmbulanceBookings(prev => [newAmb, ...prev]);
    addNotification('Ambulance Dispatched', `${ambulanceType} is on the way to ${pickupLocation}. ETA: 9 mins.`);
    return newAmb;
  };

  // Lab Test Booking
  const bookLabTest = (packageId, date, timeSlot) => {
    const pkg = labPackagesList.find(p => p.id === packageId);
    const newBooking = {
      id: `lab-${Date.now()}`,
      packageName: pkg ? pkg.name : 'Selected Lab Test',
      date,
      timeSlot,
      sampleType: pkg ? (pkg.included.some(x => x.includes('Urine')) ? 'Blood & Urine' : 'Blood Sample') : 'Blood',
      status: 'Scheduled (Home Collection)'
    };
    setLabBookings(prev => [newBooking, ...prev]);
    addNotification('Lab Test Booked', `Home sample collection for ${newBooking.packageName} scheduled for ${date}.`);
    return newBooking;
  };

  // Insurance Claims Submission
  const submitInsuranceClaim = (claimData) => {
    const claimId = `CLM-${Math.floor(1000 + Math.random() * 9000)}`;
    const newClaim = {
      id: claimId,
      policyNumber: claimData.policyNumber,
      provider: claimData.provider,
      patient: claimData.patient,
      treatment: claimData.treatment,
      amount: parseFloat(claimData.amount),
      submittedDate: new Date().toISOString().split('T')[0],
      status: 'In Review'
    };
    setInsuranceClaims(prev => [newClaim, ...prev]);
    addNotification('Claim Submitted', `Insurance claim ${claimId} has been successfully filed with ${claimData.provider}.`);
    return newClaim;
  };

  // Family Member Operations
  const addFamilyMember = (memberData) => {
    const newMember = {
      id: String(familyMembers.length + 1),
      name: memberData.name,
      relation: memberData.relation,
      age: parseInt(memberData.age),
      bloodGroup: memberData.bloodGroup,
      medicalId: `MS-${Math.floor(10000 + Math.random() * 90000)}-D`,
      allergies: memberData.allergies ? memberData.allergies.split(',').map(s => s.trim()) : ['None'],
      chronicDiseases: memberData.chronicDiseases ? memberData.chronicDiseases.split(',').map(s => s.trim()) : ['None'],
      vaccinations: []
    };
    setFamilyMembers(prev => [...prev, newMember]);
    addNotification('Family Profile Added', `Added ${newMember.name} (${newMember.relation}) to your family directory.`);
    return newMember;
  };

  // Reminders Actions
  const toggleReminder = (id) => {
    setReminders(prev => prev.map(rem => rem.id === id ? { ...rem, taken: !rem.taken } : rem));
  };

  // Add Health Vital Log
  const addVitalLog = (vitalData) => {
    const newLog = {
      date: 'Today',
      heartRate: parseInt(vitalData.heartRate),
      bloodPressure: vitalData.bloodPressure,
      oxygen: parseInt(vitalData.oxygen),
      temp: parseFloat(vitalData.temp)
    };
    setVitalsHistory(prev => {
      // keep only last 7 logs
      const updated = [...prev.slice(1), newLog];
      return updated;
    });
    addNotification('Health Vitals Updated', 'Vitals logged successfully. Telemetry updated.');
  };

  // Read notifications helper
  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <AppContext.Provider value={{
      theme,
      toggleTheme,
      user,
      setUser,
      familyMembers,
      addFamilyMember,
      vitalsHistory,
      addVitalLog,
      reminders,
      toggleReminder,
      notifications,
      markAllNotificationsRead,
      cart,
      addToCart,
      updateCartQuantity,
      clearCart,
      appointments,
      bookAppointment,
      orders,
      checkoutMedicines,
      ambulanceBookings,
      bookAmbulance,
      sosState,
      setSosState,
      triggerEmergencySOS,
      labBookings,
      bookLabTest,
      insuranceClaims,
      submitInsuranceClaim,
      healthRecords,
      setHealthRecords,
      doctorsList,
      medicinesList,
      pharmaciesList,
      labPackagesList
    }}>
      {children}
    </AppContext.Provider>
  );
};
