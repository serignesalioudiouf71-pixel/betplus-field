// FIX: Import React to resolve React.ReactNode type.
import React from 'react';

export enum Screen {
    Dashboard = 'DASHBOARD',
    Projects = 'PROJECTS',
    ProjectDetail = 'PROJECT_DETAIL',
    Map = 'MAP',
    Laboratory = 'LABORATORY',
    Reports = 'REPORTS',
    Settings = 'SETTINGS',
}

export enum Role {
    Admin = 'Admin',
    ChefProjet = 'Chef de projet',
    IngenieurGeotech = 'Ingénieur géotechnicien',
    TechnicienTerrain = 'Technicien de terrain'
}

export enum ForageStatus {
    Planifie = 'Planifié',
    EnCours = 'En cours',
    Termine = 'Terminé',
    Valide = 'Validé',
    Annule = 'Annulé'
}

export enum EchantillonStatus {
    Preleve = 'Prélevé',
    AuLabo = 'Au labo',
    Analyse = 'En analyse',
    Valide = 'Analysé & Validé',
    Rejete = 'Rejeté'
}

export interface UserProfile {
    nom: string;
    role: string;
    avatar: React.ReactNode;
}

export interface Project {
    id: string;
    nom: string;
    client: string;
    adresse: string;
    chef_projet_id: string;
    date_debut: string;
    date_fin: string;
}

export interface Forage {
    id: string;
    projet_id: string;
    code_forage: string;
    coord_lat?: number;
    coord_lon?: number;
    elevation?: number;
    date_forage: string;
    operateur: string;
    methode: string;
    profondeur_total: number;
    status: ForageStatus;
}

export interface IntervalleLitho {
    id: string;
    forage_id: string;
    top_m: number;
    bottom_m: number;
    lithologie: string;
    description: string;
    humidite: 'Sec' | 'Humide' | 'Saturé';
    couleur: string;
    recov_percent?: number;
}

export interface Echantillon {
    id: string;
    code_ech: string;
    forage_id: string;
    projet_id: string;
    top_m: number;
    bottom_m: number;
    date_prelev: string;
    statut: EchantillonStatus;
    resultats_labo?: {
        teneur_en_eau?: number;
        limites_atterberg?: { LL?: number; IP?: number };
        densite?: number;
    }
}

export interface SyncItem {
    id: string;
    type: 'ADD_FORAGE' | 'ADD_INTERVALLE' | 'ADD_ECHANTILLON';
    payload: any;
    timestamp: number;
}