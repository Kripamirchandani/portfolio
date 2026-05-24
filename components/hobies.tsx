import styles from './globals.css';

export default function Hobies() {
  const creativeHobbies = [
    {
      title: 'Algorithmic Puzzles',
      description: 'Engaging with logic puzzles and code challenges to discover more elegant pathways to processing problems.'
    },
    {
      title: 'Technical Writing',
      description: 'Breaking down intricate software development and computing theories into clear, digestible documentation.'
    },
    {
      title: 'System Customization',
      description: 'Configuring developer workspaces and environments to reach optimal physical and logical efficiency.'
    }
  ];

  return (
    <div className="hobbiesGrid">
      {creativeHobbies.map((hobby, index) => (
        <div key={index} className="hobbyCard">
          <h3>{hobby.title}</h3>
          <p>{hobby.description}</p>
        </div>
      ))}
    </div>
  );
}