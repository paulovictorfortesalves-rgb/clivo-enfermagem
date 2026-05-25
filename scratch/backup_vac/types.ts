import { NavigatorScreenParams } from '@react-navigation/native';

export type RootTabParamList = {
  Início: undefined;
  Áreas: undefined;
  Buscar:
    | {
        initialQuery?: string;
        categoryId?: string;
        title?: string;
      }
    | undefined;
  Favoritos: undefined;
  Mais: undefined;
};

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<RootTabParamList> | undefined;
  CprTimer: undefined;
  AiSettings: undefined;
  Settings: undefined;
  Category: {
    categoryId: string;
  };
  ItemDetail: {
    itemId: string;
  };
  Calculator: {
    calculatorId: string;
  };
  VaccinationAgeCalendar: {
    initialAgeGroup?: string;
  } | undefined;
  VaccinationAllVaccines: undefined;
};
