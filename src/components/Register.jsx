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

const roles = [
  {
    value: "general-staff",
    name: "General Staff",
  },
  {
    value: "developer",
    name: "Developer",
  },
  {
    value: "system-analyst",
    name: "System Analyst",
  },
];

function UserRegistration() {
  const [username, setUsername] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [gender, setGender] = useState("");
  const [selectedHobbies, setSelectedHobbies] = useState([]);
  const [role, setRole] = useState("");
  const [submittedData, setSubmittedData] = useState(null);

  function onHobbiesToggle(event) {
    const targetValue = event.target.value;
    const isChecked = event.target.checked;

    if (isChecked) {
      setSelectedHobbies((prev) => {
        return [...prev, targetValue];
      });
    } else {
      setSelectedHobbies((prev) => {
        return prev.filter((item) => item !== targetValue);
      });
    }
  }

  function onSubmit(event) {
    event.preventDefault();

    setSubmittedData({
      username,
      firstname,
      lastname,
      gender,
      hobbies: selectedHobbies,
      role,
    });
  }

  function onReset() {
    setUsername("");
    setFirstname("");
    setLastname("");
    setGender("");
    setSelectedHobbies([]);
    setRole("");
    setSubmittedData(null);
  }

  function getGenderName(value) {
    const selectedGender = genders.find(
      (item) => item.value === value
    );

    return selectedGender ? selectedGender.name : "";
  }

  function getRoleName(value) {
    const selectedRole = roles.find(
      (item) => item.value === value
    );

    return selectedRole ? selectedRole.name : " ";
  }

  function getHobbyNames(values) {
    return hobbies
      .filter((hobby) => values.includes(hobby.value))
      .map((hobby) => hobby.name)
      .join(", ");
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
          <label htmlFor="role">Role</label>

          <select
            id="role"
            name="role"
            value={role}
            onChange={(event) =>
              setRole(event.target.value)
            }
          >
              <option value="" disabled hidden></option>
            {roles.map((item) => (
              <option
                key={item.value}
                value={item.value}
              >
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <hr />

        <div className="button-container">
          <button type="button" onClick={onReset}>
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
              {getHobbyNames(
                submittedData.hobbies
              ) || "-"}
            </span>
          </div>

          <div className="result-row">
            <span>Role</span>
            <span>
              {getRoleName(submittedData.role)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserRegistration;