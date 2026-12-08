
import {
  createFamily,
  addPersonToFamily,
  getFamilyMembers
} from "./services/familyService";

import { createPerson } from "./services/personService";

function App() {

  const testFamilyWorkflow = async () => {
    try {
      // 1. Create a family
      const familyId = await createFamily("Guevara Family");

      console.log("Family created:", familyId);

      // 2. Create a person
      const personId = await createPerson({
        firstName: "John",
        middleName: "Michael",
        lastName: "Guevara",
        gender: "male",
        dateOfBirth: "1950-04-15"
      });

      console.log("Person created:", personId);

      // 3. Add person to family
      await addPersonToFamily(familyId, personId);

      console.log("Person added to family");

      // 4. Retrieve family members
      const members = await getFamilyMembers(familyId);

      console.log("Family members:", members);

    } catch (error) {
      console.error("Workflow failed:", error);
    }
  };

  return (
    <div>
      <h1>Family Tree App</h1>

      <button onClick={testFamilyWorkflow}>
        Test Family Workflow
      </button>
    </div>
  );
}

export default App;
