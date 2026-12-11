import { Col, Row } from 'reactstrap';
import { PropsWithChildren } from 'react';
import { ISkill } from './ISkill';

export default function SkillRow({ skill }: PropsWithChildren<{ skill: ISkill.Skill }>) {
  return (
    <div className="skill-inline-row">
      <Row>
        <Col sm={12} md={3} className="text-md-left">
          <h4 className="skill-category">{skill.category}</h4>
        </Col>
        <Col sm={12} md={9}>
          <p className="skill-inline-list">
            {skill.items.map((item) => (
              <span className="skill-inline-item" key={item.title}>
                {item.title}
              </span>
            ))}
          </p>
        </Col>
      </Row>
    </div>
  );
}
