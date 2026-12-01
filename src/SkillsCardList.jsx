import { useEffect, useState } from "react";
import SkillsCard from "./SkillsCard";
import useFetch from "./useFetch";
import { useParams } from "react-router-dom";

function SkillsCardList() {
  const [fetchedData, error] = useFetch("http://localhost:3000/skills");
  const [skills, setSkills] = useState([]);
  const { userid } = useParams();

  useEffect(() => {
    if (fetchedData) {
      setSkills(fetchedData);
    }
  }, [fetchedData]);

  function deleteCard(id) {
    const newskillsList = skills.filter((skill) => skill.id != id);
    setSkills(newskillsList);
  }

  if (!fetchedData || error) {
    return (
      <>
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: "350px" }}
        >
          <div
            className="d-flex spinner-border text-dark text-center justify-content-center"
            role="status"
          >
            <span className="visually-hidden text-center">
              Loading...{console.log(error)}
            </span>
          </div>
        </div>
      </>
    );
  }

  const skillsList = skills.map((skill) => (
    <SkillsCard
      key={skill.id}
      userid={userid}
      id={skill.id}
      image={skill.image}
      title={skill.title}
      desc={skill.desc}
      price={skill.price}
      deleteCard={deleteCard}
    ></SkillsCard>
  ));

  return (
    <>
      <div className="container">
        <div className="row flex-nowrap overflow-x-auto mx-0">
          {skillsList}
        </div>
      </div>
    </>
  );
}

export default SkillsCardList;
