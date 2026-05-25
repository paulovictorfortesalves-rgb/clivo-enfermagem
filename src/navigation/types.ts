import { NavigatorScreenParams } from '@react-navigation/native';
import { VaccinationCalendarType } from '../types/vaccination';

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
  VaccinationCalendar: {
    calendarType: VaccinationCalendarType;
  };
  VaccinationAllVaccines: undefined;
  ExamsList: {
    categoryId?: string;
  };
  ExamDetail: {
    examId: string;
  };
  CriticalValues: undefined;
  DiagnosisList: {
    systemName: string;
  };
  DiagnosisDetail: {
    problemId: string;
  };
};

