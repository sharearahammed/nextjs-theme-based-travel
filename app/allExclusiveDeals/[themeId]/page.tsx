'use client';

import { useParams } from 'next/navigation';
import ThemeOneExclusiveDeal from '../themeOneExclusiveDeals/page';
import ThemeTwoExclusiveDeal from '../themeTwoExclusiveDeals/page';
import ThemeThreeExclusiveDeal from '../themeThreeExclusiveDeals/page';

const SingleDealPage = () => {
  const params = useParams<{ themeId: string }>();
  const themeId = params.themeId;
  console.log('themeId', themeId);
  return (
    <div>
      <h2>Single Theme Page {themeId}</h2>
      {themeId === 'theme-1' ? (
        <ThemeOneExclusiveDeal />
      ) : themeId === 'theme-2' ? (
        <ThemeTwoExclusiveDeal />
      ) : themeId === 'theme-3' ? (
        <ThemeThreeExclusiveDeal />
      ) : null}
    </div>
  );
};
// ThemeTwoExclusiveDeal
export default SingleDealPage;
