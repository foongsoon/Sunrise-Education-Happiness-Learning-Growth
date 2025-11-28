import React from 'react';

export interface MenuItem {
  title: string;
  path: string;
  icon?: React.ReactNode;
  subItems?: string[];
}

export interface ContactInfo {
  phone: string;
  whatsapp?: string;
  whatsappName?: string;
  address: string;
  facebook: string;
}

export interface CampusInfo {
  name: string;
  contacts: ContactInfo[];
}

export type Theme = 'light' | 'dark';
export type Language = 'en' | 'zh' | 'ms';

export interface GeneratedContentState {
  [key: string]: string;
}