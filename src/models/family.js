export const createFamilyModel = ({
  familyName,
  description = "",
  createdBy = null
}) => {
  return {
    familyName,
    description,
    createdBy
  };
};