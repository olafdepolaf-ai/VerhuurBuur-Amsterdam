import type { EstimatedTerm } from './permitPeriods';
import { User } from 'firebase/auth';

export interface RDCoordinate {
    x: number;
    y: number;
}

export interface LatLngCoordinate {
    lat: number;
    lng: number;
}

export interface AddressResult {
    id: string;
    weergavenaam: string;
    centroide_rd?: string; // e.g., "POINT(121500 487000)"
    centroide_ll?: string; // e.g., "POINT(4.9 52.3)"
}

export interface PermitRecord {
    id: string;
    title: string;
    date: string; // SRU modified date (YYYY-MM-DD), or query year only for undated map records
    address: string;
    coordinates?: RDCoordinate; 
    wgs84?: LatLngCoordinate;  
    url?: string;
}

export interface GroupedLocation {
    address: string;
    wgs84: LatLngCoordinate;
    term: EstimatedTerm;
    permits: PermitRecord[];
}

export interface MapFilters {
    validOnly: boolean;
    showCurrentYear: boolean;
    showEarlierYears: boolean;
    showYears: number[];
}

export interface SavedAlert {
    id: string; 
    address: string;
    emailEnabled: boolean;
    createdAt: number;
}


