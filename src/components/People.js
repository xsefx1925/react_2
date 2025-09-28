import './People.css';
import male from './icons/male.png';
import female from './icons/female.png';

function People(props)
{
  const people = props.db;
  return(
    
    <div className='people-container'> 
      {
        people.map((person, index) => {
          return(
            <div className='card' key={index}> 
              <img src={person.photo} alt={`${person.name} ${person.surname}`} />
              <div className='name'>{person.name} {person.surname}</div>
              {}
              <div className='gender'>
                <img 
                  src={person.pol === 'male' ? male : female} 
                  alt={person.pol} 
                />
              </div>
              <div className='age'>{person.age} лет</div>
            </div>
          );
        })
      }
    </div>
  );
}

export default People;