import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { PropsWithChildren } from 'react';
import { IProfile } from './IProfile';
import { HrefTargetBlank } from '../common';

export default function ProfileContact({
  payload,
}: PropsWithChildren<{ payload: IProfile.Contact }>) {
  return <div className="profile-contact-item">{createLink(payload)}</div>;
}

function createLink(payload: IProfile.Contact) {
  const content = (
    <>
      <FontAwesomeIcon className="profile-contact-icon" icon={payload.icon} />
      <span>{payload.title || payload.link}</span>
    </>
  );

  return payload.link ? (
    <HrefTargetBlank url={payload.link} text={content} />
  ) : (
    <span className="profile-contact-link">{content}</span>
  );
}
