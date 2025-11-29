import { createContext, useContext, useState } from 'react';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  // Users data (for admin management)
  const [users, setUsers] = useState([
    { id: 1, name: 'John Smith', email: 'john@example.com', role: 'professional', status: 'active', joinDate: '2024-01-15' },
    { id: 2, name: 'Sarah Johnson', email: 'sarah@example.com', role: 'user', status: 'active', joinDate: '2024-02-20' },
    { id: 3, name: 'Mike Wilson', email: 'mike@example.com', role: 'professional', status: 'pending', joinDate: '2024-03-10' },
    { id: 4, name: 'Emily Davis', email: 'emily@example.com', role: 'user', status: 'active', joinDate: '2024-03-15' },
  ]);

  // Jobs/Contracts (shared between professionals and users)
  const [jobs, setJobs] = useState([
    { id: 1, title: 'Plumbing Repair', client: 'Sarah Johnson', professional: 'John Smith', status: 'in-progress', date: '2024-11-25', payment: '$150' },
    { id: 2, title: 'Electrical Installation', client: 'Emily Davis', professional: 'John Smith', status: 'completed', date: '2024-11-20', payment: '$250' },
    { id: 3, title: 'Home Cleaning', client: 'Sarah Johnson', professional: 'Mike Wilson', status: 'pending', date: '2024-11-28', payment: '$80' },
  ]);

  // Services (offered by professionals)
  const [services, setServices] = useState([
    { id: 1, name: 'Plumbing', status: 'Active', category: 'Home Repair', professionals: 12 },
    { id: 2, name: 'Electrical Work', status: 'Active', category: 'Home Repair', professionals: 8 },
    { id: 3, name: 'Cleaning', status: 'Inactive', category: 'Home Services', professionals: 15 },
    { id: 4, name: 'Painting', status: 'Active', category: 'Home Improvement', professionals: 10 },
    { id: 5, name: 'Carpentry', status: 'Active', category: 'Home Improvement', professionals: 6 },
    { id: 6, name: 'HVAC Services', status: 'Active', category: 'Home Repair', professionals: 5 },
  ]);

  // Professionals (for user dashboard)
  const [professionals, setProfessionals] = useState([
    { id: 1, name: 'John Smith', title: 'Master Plumber', rating: 4.8, jobs: 156, available: true, services: ['Plumbing', 'Electrical Work'] },
    { id: 2, name: 'Mike Wilson', title: 'Home Services', rating: 4.6, jobs: 98, available: true, services: ['Cleaning', 'Painting'] },
    { id: 3, name: 'David Brown', title: 'Electrician', rating: 4.9, jobs: 203, available: false, services: ['Electrical Work'] },
  ]);

  // Hired professionals (for user dashboard)
  const [hiredProfessionals, setHiredProfessionals] = useState([
    { id: 1, name: 'John Smith', service: 'Plumbing Repair', status: 'active', startDate: '2024-11-25' },
  ]);

  // Support tickets
  const [tickets, setTickets] = useState([
    { id: 1, title: 'Payment Issue', user: 'Sarah Johnson', status: 'open', priority: 'high', date: '2024-11-28' },
    { id: 2, title: 'Profile Update', user: 'Emily Davis', status: 'resolved', priority: 'low', date: '2024-11-27' },
  ]);

  // Admin actions
  const approveUser = (userId) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, status: 'active' } : user
    ));
  };

  const deleteUser = (userId) => {
    setUsers(users.filter(user => user.id !== userId));
    // Also remove related jobs and services
    setJobs(jobs.filter(job => {
      const user = users.find(u => u.id === userId);
      return user && job.professional !== user.name && job.client !== user.name;
    }));
  };

  const toggleService = (serviceId) => {
    setServices(services.map(service => 
      service.id === serviceId ? { ...service, status: service.status === 'Active' ? 'Inactive' : 'Active' } : service
    ));
  };

  // Professional actions
  const completeJob = (jobId) => {
    setJobs(jobs.map(job => 
      job.id === jobId ? { ...job, status: 'completed' } : job
    ));
  };

  // User actions
  const hireProfessional = (professional, service) => {
    const newContract = {
      id: hiredProfessionals.length + 1,
      name: professional.name,
      service: service,
      status: 'active',
      startDate: new Date().toISOString().split('T')[0]
    };
    setHiredProfessionals([...hiredProfessionals, newContract]);
    
    // Create a new job
    const newJob = {
      id: jobs.length + 1,
      title: service,
      client: 'Current User',
      professional: professional.name,
      status: 'pending',
      date: new Date().toISOString().split('T')[0],
      payment: '$100'
    };
    setJobs([...jobs, newJob]);
  };

  const endContract = (contractId) => {
    setHiredProfessionals(hiredProfessionals.filter(contract => contract.id !== contractId));
  };

  // Support actions
  const resolveTicket = (ticketId) => {
    setTickets(tickets.map(ticket => 
      ticket.id === ticketId ? { ...ticket, status: 'resolved' } : ticket
    ));
  };

  const value = {
    users,
    jobs,
    services,
    professionals,
    hiredProfessionals,
    tickets,
    approveUser,
    deleteUser,
    toggleService,
    completeJob,
    hireProfessional,
    endContract,
    resolveTicket,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};
