declare module 'react-map-gl' {
  import * as React from 'react';
  
  export type ViewStateChangeEvent = {
    viewState: {
      longitude: number;
      latitude: number;
      zoom: number;
      bearing?: number;
      pitch?: number;
      padding?: number;
    }
  };
  
  export type MapProps = {
    mapboxAccessToken?: string;
    mapStyle?: string;
    onMove?: (evt: ViewStateChangeEvent) => void;
    children?: React.ReactNode;
    longitude?: number;
    latitude?: number;
    zoom?: number;
    bearing?: number;
    pitch?: number;
    padding?: number;
  };
  
  export type MarkerProps = {
    longitude: number;
    latitude: number;
    anchor?: string;
    onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
    children?: React.ReactNode;
  };
  
  export type NavigationControlProps = {
    position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
    showCompass?: boolean;
    showZoom?: boolean;
  };
  
  export type PopupProps = {
    longitude: number;
    latitude: number;
    anchor?: string;
    closeButton?: boolean;
    closeOnClick?: boolean;
    onClose?: () => void;
    className?: string;
    children?: React.ReactNode;
  };
  
  export default class Map extends React.Component<MapProps> {}
  export class Marker extends React.Component<MarkerProps> {}
  export class NavigationControl extends React.Component<NavigationControlProps> {}
  export class Popup extends React.Component<PopupProps> {}
}
