import { PropsWithChildren } from 'react';
import { CommonRows } from '../common/CommonRow';
import { EmptyRowCol } from '../common';
import { IRow } from '../common/IRow';
import { ShowMoreWrapper } from '../common/ShowMoreWrapper';
import { Style } from '../common/Style';
import Util from '../common/Util';
import { ISideProject } from './ISideProject';
import { SkillKeywords } from '../common/SkillKeywords';

export default function SideProjectRow({
  payload,
}: PropsWithChildren<{ payload: ISideProject.Payload }>) {
  return (
    <EmptyRowCol>
      <ShowMoreWrapper showMoreCount={payload.showMoreCount}>
        {payload.list.map((item, index) => {
          return (
            <CommonRows
              key={index.toString()}
              payload={serialize(item)}
              index={index}
              className="side-project-item"
            />
          );
        })}
      </ShowMoreWrapper>
    </EmptyRowCol>
  );
}

function serialize(payload: ISideProject.Item): IRow.Payload {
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
      title: payload.websiteHref ? (
        <span>
          {payload.title}{' '}
          <a
            href={payload.websiteHref}
            target="_blank"
            rel="noreferrer"
            style={{ fontSize: '12px', fontWeight: 400 }}
          >
            Website ↗
          </a>
        </span>
      ) : (
        payload.title
      ),
      subTitle: payload.where,
      descriptions: payload.descriptions,
      footer: <SkillKeywords keywords={payload.skillKeywords || []} />,
    },
  };
}
