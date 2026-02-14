import "./App.css";
import { Person, Student, Teacher } from "./Person";

function App() {
  // Creating instances
  const person = new Person("Alex Johnson", 30);
  const student = new Student("Emma Watson", 20, "Computer Science");
  const teacher = new Teacher("Dr. James Wilson", 45, "Mathematics");

  // Polymorphism: same method call, different behavior
  const people = [person, student, teacher];

  return (
    <div className="container">
      <h1>Person Class Hierarchy</h1>

      {people.map((p, index) => (
        <div key={index} className="card">
          <h2>
            {p.name} ({p.constructor.name})
          </h2>
          <p>Age: {p.age}</p>
          <p className="intro">{p.introduce()}</p>

          {p.major && <p>Major: {p.major}</p>}
          {p.subject && <p>Teaching: {p.subject}</p>}
        </div>
      ))}
    </div>
  );
}

export default App;
