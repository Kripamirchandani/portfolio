import styles from './globals.css';

export default function Interest() {
  const technicalInterests = [
    'Artificial Intelligence',
    'Machine Learning',
    'Backend Architecture',
    'Algorithm Optimization',
    'Database Systems',
    'Data Structures',
    'Predictive Modeling',
    'Neural Networks'
  ];

  return (
    <div className="interestsContent">
      <div className="profileText">
        <p>
          My engineering approach centers around exploring complex computing architectures, data paradigms, 
          and building high-efficiency systems. I dedicate my focus to mapping intelligent back-end solutions 
          that seamlessly interact with advanced data modules.
        </p>
        <p>
          I am deeply invested in understanding structural runtime efficiencies and developing models that can intelligently 
          parse, adapt, and scale securely under load.
        </p>
      </div>
      <div>
        <div className="grid">
          {technicalInterests.map((interest, index) => (
            <div key={index} className="tagCard">
              {interest}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}