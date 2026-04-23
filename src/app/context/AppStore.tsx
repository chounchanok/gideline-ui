import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Task, Employee, EmployeeTaskStatus, UserRole,
  initialTasks, employees, initialEmployeeTaskStatuses, TODAY,
} from '../data/mockData';

interface AppStoreType {
  tasks: Task[];
  employees: Employee[];
  employeeTaskStatuses: EmployeeTaskStatus[];
  currentEmployee: Employee;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  updateTaskStatus: (taskId: string, status: 'pending' | 'submitted') => void;
  updateEmployeeTaskStatus: (employeeId: string, taskId: string, status: 'pending' | 'submitted') => void;
  addTask: (task: Task) => void;
  showNotification: boolean;
  setShowNotification: (v: boolean) => void;
  pendingTodayTasks: Task[];
  getEmployeeTasks: (employeeId: string) => { task: Task; status: EmployeeTaskStatus }[];
  getTodayTasks: () => Task[];
}

const AppStoreContext = createContext<AppStoreType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [empStatuses, setEmpStatuses] = useState<EmployeeTaskStatus[]>(initialEmployeeTaskStatuses);
  const [userRole, setUserRole] = useState<UserRole>('employee');
  const [showNotification, setShowNotification] = useState(false);
  const [notifiedSlots, setNotifiedSlots] = useState<Set<string>>(new Set());

  const currentEmployee = employees[0];

  const getTodayTasks = useCallback(() => {
    return tasks.filter(t => t.scheduledDate === TODAY);
  }, [tasks]);

  const pendingTodayTasks = tasks.filter(
    t => t.scheduledDate === TODAY && t.status === 'pending',
  );

  useEffect(() => {
    const check = () => {
      const now = new Date();
      const h = now.getHours();
      const m = now.getMinutes();
      const slotKey = `${now.toDateString()}-${h}`;
      const isNotifTime = (h === 9 && m < 2) || (h === 15 && m < 2);
      if (isNotifTime && !notifiedSlots.has(slotKey) && pendingTodayTasks.length > 0) {
        setShowNotification(true);
        setNotifiedSlots(prev => new Set([...prev, slotKey]));
      }
    };
    const interval = setInterval(check, 30000);
    check();
    return () => clearInterval(interval);
  }, [notifiedSlots, pendingTodayTasks.length]);

  const updateTaskStatus = useCallback(
    (taskId: string, status: 'pending' | 'submitted') => {
      setTasks(prev =>
        prev.map(t =>
          t.id === taskId
            ? {
                ...t,
                status,
                submittedAt:
                  status === 'submitted'
                    ? new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
                    : undefined,
              }
            : t,
        ),
      );
    },
    [],
  );

  const updateEmployeeTaskStatus = useCallback(
    (employeeId: string, taskId: string, status: 'pending' | 'submitted') => {
      setEmpStatuses(prev => {
        const existing = prev.find(
          s => s.employeeId === employeeId && s.taskId === taskId,
        );
        const time = new Date().toLocaleTimeString('th-TH', {
          hour: '2-digit',
          minute: '2-digit',
        });
        if (existing) {
          return prev.map(s =>
            s.employeeId === employeeId && s.taskId === taskId
              ? { ...s, status, submittedAt: status === 'submitted' ? time : undefined }
              : s,
          );
        }
        return [
          ...prev,
          { employeeId, taskId, status, submittedAt: status === 'submitted' ? time : undefined },
        ];
      });
    },
    [],
  );

  const addTask = useCallback((task: Task) => {
    setTasks(prev => [...prev, task]);
  }, []);

  const getEmployeeTasks = useCallback(
    (employeeId: string) =>
      tasks
        .filter(t => t.assignedTo.includes(employeeId) && t.scheduledDate === TODAY)
        .map(task => {
          const statusRecord = empStatuses.find(
            s => s.employeeId === employeeId && s.taskId === task.id,
          );
          return {
            task,
            status: statusRecord ?? {
              employeeId,
              taskId: task.id,
              status: 'pending' as const,
            },
          };
        })
        .sort((a, b) => a.task.priority - b.task.priority),
    [tasks, empStatuses],
  );

  return (
    <AppStoreContext.Provider
      value={{
        tasks,
        employees,
        employeeTaskStatuses: empStatuses,
        currentEmployee,
        userRole,
        setUserRole,
        updateTaskStatus,
        updateEmployeeTaskStatus,
        addTask,
        showNotification,
        setShowNotification,
        pendingTodayTasks,
        getEmployeeTasks,
        getTodayTasks,
      }}
    >
      {children}
    </AppStoreContext.Provider>
  );
}

export function useApp(): AppStoreType {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
