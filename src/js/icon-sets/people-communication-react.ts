import { createElement, forwardRef } from 'react';
import { PixelIcon, type PixelIconProps } from '../icons.js';

// Named exports for the people and communication icons, matching
// @carbon/icons-react component names.
type NamedProps = Omit<PixelIconProps, 'name'>;
const named = (name: string, display: string) => {
  const C = forwardRef<SVGSVGElement, NamedProps>((props, ref) => createElement(PixelIcon, { ...props, name, ref }));
  C.displayName = display;
  return C;
};

export const Alarm = named('alarm', 'Alarm');
export const At = named('at', 'At');
export const Bullhorn = named('bullhorn', 'Bullhorn');
export const CalendarAdd = named('calendar-add', 'CalendarAdd');
export const Chat = named('chat', 'Chat');
export const EmailNew = named('email-new', 'EmailNew');
export const Event = named('event', 'Event');
export const Events = named('events', 'Events');
export const FaceSatisfied = named('face-satisfied', 'FaceSatisfied');
export const Forum = named('forum', 'Forum');
export const Globe = named('globe', 'Globe');
export const Group = named('group', 'Group');
export const Hashtag = named('hashtag', 'Hashtag');
export const Headset = named('headset', 'Headset');
export const Identification = named('identification', 'Identification');
export const Location = named('location', 'Location');
export const LocationFilled = named('location-filled', 'LocationFilled');
export const MailAll = named('mail-all', 'MailAll');
export const MailReply = named('mail-reply', 'MailReply');
export const Microphone = named('microphone', 'Microphone');
export const MicrophoneOff = named('microphone-off', 'MicrophoneOff');
export const NotificationNew = named('notification-new', 'NotificationNew');
export const NotificationOff = named('notification-off', 'NotificationOff');
export const Phone = named('phone', 'Phone');
export const PhoneFilled = named('phone-filled', 'PhoneFilled');
export const PhoneOff = named('phone-off', 'PhoneOff');
export const Reply = named('reply', 'Reply');
export const SendAlt = named('send-alt', 'SendAlt');
export const ThumbsDown = named('thumbs-down', 'ThumbsDown');
export const ThumbsUp = named('thumbs-up', 'ThumbsUp');
export const UserAdmin = named('user-admin', 'UserAdmin');
export const UserAvatar = named('user-avatar', 'UserAvatar');
export const UserAvatarFilled = named('user-avatar-filled', 'UserAvatarFilled');
export const UserFilled = named('user-filled', 'UserFilled');
export const UserFollow = named('user-follow', 'UserFollow');
export const UserMultiple = named('user-multiple', 'UserMultiple');
export const UserProfile = named('user-profile', 'UserProfile');
export const UserSpeaker = named('user-speaker', 'UserSpeaker');
export const Video = named('video', 'Video');
export const VideoOff = named('video-off', 'VideoOff');
export const Voicemail = named('voicemail', 'Voicemail');
