import {
  colorComplementaryPure,
  colorStatusWarningPure,
  colorStatusPositivePure,
  colorStatusNegativePure,
} from '@useblu/ocean-tokens/web/tokens';

export const mockedDoughnutData = [
  {
    id: 1,
    count: 35,
    percentage: 35,
    color: colorComplementaryPure,
    descriptionLevel1: 'A vencer',
    descriptionLevel2: 35,
  },
  {
    id: 2,
    count: 10,
    percentage: 10,
    color: colorStatusWarningPure,
    descriptionLevel1: 'Vencidos',
    descriptionLevel2: 10,
  },
  {
    id: 3,
    count: 50,
    percentage: 50,
    color: colorStatusPositivePure,
    descriptionLevel1: 'Pagos',
    descriptionLevel2: 50,
  },
  {
    id: 4,
    count: 5,
    percentage: 5,
    color: colorStatusNegativePure,
    descriptionLevel1: 'Cancelados',
    descriptionLevel2: 5,
  },
];

export default mockedDoughnutData;
