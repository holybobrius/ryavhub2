import { saveCommonAwards, saveUserAwards } from "./model/saveUserAwards";

export const getSaveAwardInfo = (key: string) => {
  const award = saveUserAwards.find((award) => award.key === key);
  return award;
};

export const getSaveCommonAwardInfo = (key: string) => {
  const award = saveCommonAwards.find((award) => award.key === key);
  return award;
};
