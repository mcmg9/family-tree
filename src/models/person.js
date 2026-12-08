export const createPersonModel = ({
  firstName,
  middleName = "",
  lastName,
  gender = null,
  dateOfBirth = null,
  dateOfDeath = null,
  biography = "",
  photoUrl = null
}) => {

  if (!firstName || !lastName) {
    throw new Error("First name and last name are required");
  }

  return {
    firstName: firstName.trim(),
    middleName: middleName.trim(),
    lastName: lastName.trim(),
    gender,
    dateOfBirth,
    dateOfDeath,
    biography,
    photoUrl
  };
};