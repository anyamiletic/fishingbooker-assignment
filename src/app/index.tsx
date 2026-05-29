import { Redirect } from 'expo-router';

import { DefaultCharterId } from '@/constants/theme';

export default function Index() {
  return <Redirect href={`/charter/${DefaultCharterId}`} />;
}
