export interface NotificationSettings {
  desktopNotifications: boolean;
  browserNotifications: boolean;
  emailNotifications: boolean;
  smsNotifications: boolean;
  whatsAppNotifications: boolean;
  slackNotifications: boolean;
  meetingAlerts: boolean;
  leadAlerts: boolean;
  dealAlerts: boolean;
  taskAlerts: boolean;
  aiAlerts: boolean;
  systemAlerts: boolean;
}

export const mockNotificationSettings: NotificationSettings = {
  desktopNotifications: true,
  browserNotifications: true,
  emailNotifications: true,
  smsNotifications: false,
  whatsAppNotifications: false,
  slackNotifications: true,
  meetingAlerts: true,
  leadAlerts: true,
  dealAlerts: true,
  taskAlerts: true,
  aiAlerts: true,
  systemAlerts: true,
};
