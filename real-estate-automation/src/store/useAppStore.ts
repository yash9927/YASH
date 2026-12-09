import { create } from 'zustand';
import { mockLeadsData, type Lead, type PipelineStage } from '../mock/leads/leads';
import { mockDeals, type Deal } from '../mock/deals/deals';
import { mockTasks, type Task } from '../mock/tasks/tasks';
import { mockProperties, type Property } from '../mock/properties/properties';
import { mockNotifications } from '../mock/notifications/notifications';
import { type AppNotification } from '../mock/notifications/types';
import { mockAutomations } from '../mock/automations/automations';
import { type AutomationWorkflow } from '../mock/automations/types';

interface AppState {
  // Leads
  leads: Lead[];
  addLead: (lead: Lead) => void;
  updateLead: (id: string, updates: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  moveLeadStage: (id: string, stage: PipelineStage) => void;

  // Deals
  deals: Deal[];
  addDeal: (deal: Deal) => void;
  updateDeal: (id: string, updates: Partial<Deal>) => void;
  deleteDeal: (id: string) => void;

  // Tasks
  tasks: Task[];
  addTask: (task: Task) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;

  // Properties
  properties: Property[];
  addProperty: (property: Property) => void;
  updateProperty: (id: string, updates: Partial<Property>) => void;
  deleteProperty: (id: string) => void;

  // Notifications
  notifications: AppNotification[];
  addNotification: (notification: AppNotification) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  deleteNotification: (id: string) => void;

  // Automations
  workflows: AutomationWorkflow[];
  addWorkflow: (workflow: AutomationWorkflow) => void;
  updateWorkflow: (id: string, updates: Partial<AutomationWorkflow>) => void;
  deleteWorkflow: (id: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Leads
  leads: mockLeadsData,
  addLead: (lead) => set((state) => ({ leads: [lead, ...state.leads] })),
  updateLead: (id, updates) => set((state) => ({
    leads: state.leads.map(lead => lead.id === id ? { ...lead, ...updates } : lead)
  })),
  deleteLead: (id) => set((state) => ({
    leads: state.leads.filter(lead => lead.id !== id)
  })),
  moveLeadStage: (id, stage) => set((state) => ({
    leads: state.leads.map(lead => lead.id === id ? { ...lead, pipelineStage: stage } : lead)
  })),

  // Deals
  deals: mockDeals,
  addDeal: (deal) => set((state) => ({ deals: [deal, ...state.deals] })),
  updateDeal: (id, updates) => set((state) => ({
    deals: state.deals.map(deal => deal.id === id ? { ...deal, ...updates } : deal)
  })),
  deleteDeal: (id) => set((state) => ({
    deals: state.deals.filter(deal => deal.id !== id)
  })),

  // Tasks
  tasks: mockTasks,
  addTask: (task) => set((state) => ({ tasks: [task, ...state.tasks] })),
  updateTask: (id, updates) => set((state) => ({
    tasks: state.tasks.map(task => task.id === id ? { ...task, ...updates } : task)
  })),
  deleteTask: (id) => set((state) => ({
    tasks: state.tasks.filter(task => task.id !== id)
  })),

  // Properties
  properties: mockProperties,
  addProperty: (property) => set((state) => ({ properties: [property, ...state.properties] })),
  updateProperty: (id, updates) => set((state) => ({
    properties: state.properties.map(property => property.id === id ? { ...property, ...updates } : property)
  })),
  deleteProperty: (id) => set((state) => ({
    properties: state.properties.filter(property => property.id !== id)
  })),

  // Notifications
  notifications: mockNotifications,
  addNotification: (notification) => set((state) => ({ notifications: [notification, ...state.notifications] })),
  markNotificationRead: (id) => set((state) => ({
    notifications: state.notifications.map(n => n.id === id ? { ...n, isRead: true } : n)
  })),
  markAllNotificationsRead: () => set((state) => ({
    notifications: state.notifications.map(n => ({ ...n, isRead: true }))
  })),
  deleteNotification: (id) => set((state) => ({
    notifications: state.notifications.filter(n => n.id !== id)
  })),

  // Automations
  workflows: mockAutomations,
  addWorkflow: (workflow) => set((state) => ({ workflows: [workflow, ...state.workflows] })),
  updateWorkflow: (id, updates) => set((state) => ({
    workflows: state.workflows.map(workflow => workflow.id === id ? { ...workflow, ...updates } : workflow)
  })),
  deleteWorkflow: (id) => set((state) => ({
    workflows: state.workflows.filter(workflow => workflow.id !== id)
  }))
}));
