import { PropsWithChildren } from 'react';
import ProfileContact from './contact';
import { IProfile } from './IProfile';
import { PreProcessingComponent } from '../common/PreProcessingComponent';

type Payload = IProfile.Payload;

export const Profile = {
  Component: ({ payload }: PropsWithChildren<{ payload: Payload }>) => {
    return PreProcessingComponent<Payload>({
      payload,
      component: Component,
    });
  },
};

function Component({ payload }: PropsWithChildren<{ payload: Payload }>) {
  const { contact, name } = payload;
  return (
    <div className="profile-section">
      {createNameArea(name)}
      {createProfileContactMap(contact)}
    </div>
  );
}
function createNameArea(name: Payload['name']) {
  return (
    <div className="profile-name-row">
      <h1 className="profile-name">
        <span>{name.title}</span>
        {name.small ? <span className="profile-role">{name.small}</span> : null}
      </h1>
    </div>
  );
}

function createProfileContactMap(contacts: Payload['contact']) {
  return (
    <div className="profile-contacts-row">
      {contacts.map((contact) => (
        <ProfileContact key={contact.link || contact.title} payload={contact} />
      ))}
    </div>
  );
}
