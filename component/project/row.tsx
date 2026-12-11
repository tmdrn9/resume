import { PropsWithChildren } from 'react';
import { IProject } from './IProject';
import { CommonRows } from '../common/CommonRow';
import { IRow } from '../common/IRow';
import { ShowMoreWrapper } from '../common/ShowMoreWrapper';
import { Style } from '../common/Style';
import Util from '../common/Util';
import { SkillKeywords } from '../common/SkillKeywords';

export default function ProjectRow({ payload }: PropsWithChildren<{ payload: IProject.Payload }>) {
  return (
    <div className="project-list">
      <ShowMoreWrapper showMoreCount={payload.showMoreCount}>
        {payload.list.map((item, index) => {
          return (
            <div className="project-print-block" key={index.toString()}>
              <CommonRows payload={serialize(item)} index={index} className="project-item" />
            </div>
          );
        })}
      </ShowMoreWrapper>
    </div>
  );
}

function serialize(payload: IProject.Item): IRow.Payload {
  const title = Util.getFormattingPeriod(payload.startedAt, payload.endedAt);

  return {
    left: {
      title,
      subTitle: payload.contribution ? (
        <span style={{ ...Style.gray, fontSize: '14px' }}>{payload.contribution}</span>
      ) : (
        undefined
      ),
    },
    right: {
      title: payload.title,
      subTitle: payload.where,
      descriptions: payload.descriptions,
      footer: <SkillKeywords keywords={payload.skillKeywords || []} />,
    },
  };
}
