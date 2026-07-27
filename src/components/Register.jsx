import { useState } from "react";
import "../App.css";

const hobbies = [
  {
    value: "music",
    name: "Music",
  },
  {
    value: "movie",
    name: "Movies",
  },
  {
    value: "plastic-model",
    name: "Plastic Model",
  },
];

const genders = [
  {
    value: "male",
    name: "Male",
  },
  {
    value: "female",
    name: "Female",
  },
  {
    value: "others",
    name: "Others",
  },
];

const departments = [
  {
    value: "Manager",
    name: "Manager",
    positions: [
      {
        value: "developer-manager",
        name: "Developer manager",
      },
      {
        value: "cybersecurity-manager",
        name: "Cybersecurity Manager",
      },
      {
        value: "data-analyst-manager",
        name: "Data Analyst Manager",
      },
    ],
  },
  {
    value: "information-technology",
    name: "Information Technology",
    positions: [
      {
        value: "developer",
        name: "Developer",
      },
      {
        value: "data analyst",
        name: "Data Analyst",
      },
      {
        value: "cybersecurity",
        name: "Cybersecurity",
      },
    ],
  },
  {
    value: "director",
    name: "Director",
    positions: [
      {
        value: "CISO",
        name: "Chief Information Security Officer (CISO)",
      },
      {
        value: "CFO",
        name: "Chief Financial Officer (CFO)",
      },
      {
        value: "CEO",
        name: "Chief Executive Officer (CEO)",
      },
    ],
  },
];

function UserRegistration() {
  const [username, setUsername] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [gender, setGender] = useState("");
  const [selectedHobbies, setSelectedHobbies] = useState([]);
  const [department, setDepartment] = useState("");
  const [jobPosition, setJobPosition] = useState("");
  const [submittedData, setSubmittedData] = useState(null);

  const selectedDepartment = departments.find(
    (item) => item.value === department
  );

  const availablePositions = selectedDepartment
    ? selectedDepartment.positions
    : [];

  function onHobbiesToggle(event) {
    const hobbyValue = event.target.value;
    const isChecked = event.target.checked;

    if (isChecked) {
      setSelectedHobbies((previousHobbies) => {
        if (previousHobbies.includes(hobbyValue)) {
          return previousHobbies;
        }

        return [...previousHobbies, hobbyValue];
      });
    } else {
      setSelectedHobbies((previousHobbies) => {
        return previousHobbies.filter(
          (item) => item !== hobbyValue
        );
      });
    }
  }

  function onDepartmentChange(event) {
    const departmentValue = event.target.value;

    setDepartment(departmentValue);

    setJobPosition("");
  }

  function onSubmit(event) {
    event.preventDefault();

    setSubmittedData({
      username,
      firstname,
      lastname,
      gender,
      hobbies: selectedHobbies,
      department,
      jobPosition,
    });
  }

  function onReset() {
    setUsername("");
    setFirstname("");
    setLastname("");
    setGender("");
    setSelectedHobbies([]);
    setDepartment("");
    setJobPosition("");

    setSubmittedData(null);
  }

  function getGenderName(value) {
    const selectedGender = genders.find(
      (item) => item.value === value
    );

    return selectedGender ? selectedGender.name : "";
  }

  function getHobbyNames(values) {
    return hobbies
      .filter((hobby) => values.includes(hobby.value))
      .map((hobby) => hobby.name)
      .join(", ");
  }

  function getDepartmentName(value) {
    const selected = departments.find(
      (item) => item.value === value
    );

    return selected ? selected.name : "";
  }

  function getPositionName(departmentValue, positionValue) {
    const selected = departments.find(
      (item) => item.value === departmentValue
    );

    const position = selected?.positions.find(
      (item) => item.value === positionValue
    );

    return position ? position.name : "";
  }

  return (
    <div className="user-registration">
      <h1>User Registration</h1>

      <hr />

      <form onSubmit={onSubmit}>
        <div className="form-row">
          <label htmlFor="username">Username</label>

          <input
            type="text"
            id="username"
            name="username"
            value={username}
            onChange={(event) =>
              setUsername(event.target.value)
            }
            required
          />
        </div>

        <div className="form-row">
          <label htmlFor="firstname">Firstname</label>

          <input
            type="text"
            id="firstname"
            name="firstname"
            value={firstname}
            onChange={(event) =>
              setFirstname(event.target.value)
            }
            required
          />
        </div>

        <div className="form-row">
          <label htmlFor="lastname">Lastname</label>

          <input
            type="text"
            id="lastname"
            name="lastname"
            value={lastname}
            onChange={(event) =>
              setLastname(event.target.value)
            }
            required
          />
        </div>

        <div className="form-row">
          <span>Gender</span>

          <div className="choices">
            {genders.map((item) => (
              <label key={item.value}>
                <input
                  type="radio"
                  name="gender"
                  value={item.value}
                  checked={gender === item.value}
                  onChange={(event) =>
                    setGender(event.target.value)
                  }
                  required
                />

                {item.name}
              </label>
            ))}
          </div>
        </div>

        <div className="form-row">
          <span>Hobbies</span>

          <div className="choices">
            {hobbies.map((item) => (
              <label key={item.value}>
                <input
                  type="checkbox"
                  name="hobbies"
                  value={item.value}
                  checked={selectedHobbies.includes(
                    item.value
                  )}
                  onChange={onHobbiesToggle}
                />

                {item.name}
              </label>
            ))}
          </div>
        </div>

        <div className="form-row">
          <label htmlFor="department">Department</label>

          <select
            id="department"
            name="department"
            value={department}
            onChange={onDepartmentChange}
            required
          >
            <option value="" disabled hidden>
              Select department
            </option>

            {departments.map((item) => (
              <option
                key={item.value}
                value={item.value}
              >
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <label htmlFor="job-position">
            Job Position
          </label>

          <select
            id="job-position"
            name="job-position"
            value={jobPosition}
            onChange={(event) =>
              setJobPosition(event.target.value)
            }
            disabled={!department}
            required
          >
            <option value="" disabled hidden>
              Select position
            </option>

            {availablePositions.map((position) => (
              <option
                key={position.value}
                value={position.value}
              >
                {position.name}
              </option>
            ))}
          </select>
        </div>

        <hr />

        <div className="button-container">
          <button
            type="button"
            onClick={onReset}
          >
            Reset
          </button>

          <button type="submit">
            Submit
          </button>
        </div>
      </form>

      {submittedData && (
        <div className="result">
          <hr />

          <div className="result-row">
            <span>Username</span>
            <span>{submittedData.username}</span>
          </div>

          <div className="result-row">
            <span>Firstname</span>
            <span>{submittedData.firstname}</span>
          </div>

          <div className="result-row">
            <span>Lastname</span>
            <span>{submittedData.lastname}</span>
          </div>

          <div className="result-row">
            <span>Gender</span>
            <span>
              {getGenderName(submittedData.gender)}
            </span>
          </div>

          <div className="result-row">
            <span>Hobbies</span>
            <span>
              {getHobbyNames(submittedData.hobbies) || "-"}
            </span>
          </div>

          <div className="result-row">
            <span>Department</span>
            <span>
              {getDepartmentName(
                submittedData.department
              )}
            </span>
          </div>

          <div className="result-row">
            <span>Job Position</span>
            <span>
              {getPositionName(
                submittedData.department,
                submittedData.jobPosition
              )}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserRegistration;