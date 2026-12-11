import { PropsWithChildren } from 'react';
import { CommonSection } from '../common/CommonSection';
import { ISummary } from './ISummary';
import { PreProcessingComponent } from '../common/PreProcessingComponent';
import { renderRichText } from '../common/RichText';

type Payload = ISummary.Payload;

export const Summary = {
  Component: ({ payload }: PropsWithChildren<{ payload: Payload }>) => {
    return PreProcessingComponent<Payload>({
      payload,
      component: Component,
    });
  },
};

function Component({ payload }: PropsWithChildren<{ payload: Payload }>) {
  return (
    <CommonSection title="SUMMARY" hideTitle>
      <div className="summary-highlight-box">
        <div className="summary-highlight-title">SUMMARY</div>
        <ul className="summary-highlight-list">
          {payload.highlights.map((highlight) => (
            <li key={highlight}>{renderRichText(highlight)}</li>
          ))}
        </ul>
      </div>
    </CommonSection>
  );
}
